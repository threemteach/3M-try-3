import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { requireAdminApi } from "@/lib/api-security";
import { parseProjectFormData } from "@/lib/project-validation";
import {
  buildProjectPayload,
  isMissingPreviewColumnError,
  refreshProjectPages,
  resolveOptionalImage,
  uploadProjectImage,
} from "@/lib/project-storage";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const auth = await requireAdminApi(request);
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = await context.params;
    const formData = await request.formData();
    const input = parseProjectFormData(formData);
    const uploadedPaths: string[] = [];
    const removedPaths: string[] = [];
    const folder = `${input.slug}-${id}`;

    try {
      const coverPath = await resolveOptionalImage(
        auth.supabase,
        formData.get("coverImage"),
        input.existingCoverPath,
        folder,
        uploadedPaths,
        removedPaths
      );
      if (!coverPath) throw new Error("A cover image is required.");

      const desktopPreviewPath = await resolveOptionalImage(
        auth.supabase,
        formData.get("desktopPreviewImage"),
        input.existingDesktopPreviewPath,
        folder,
        uploadedPaths,
        removedPaths
      );
      const mobilePreviewPath = await resolveOptionalImage(
        auth.supabase,
        formData.get("mobilePreviewImage"),
        input.existingMobilePreviewPath,
        folder,
        uploadedPaths,
        removedPaths
      );

      const galleryPaths = [...input.existingGalleryPaths];
      const galleryFiles = formData
        .getAll("galleryImages")
        .filter((item): item is File => item instanceof File && item.size > 0);
      if (galleryPaths.length + galleryFiles.length > 12) {
        throw new Error("Keep no more than 12 gallery images.");
      }
      for (const file of galleryFiles) {
        const path = await uploadProjectImage(auth.supabase, file, folder);
        uploadedPaths.push(path);
        galleryPaths.push(path);
      }

      const { data: previous } = await auth.supabase
        .from("projects")
        .select("*")
        .eq("id", id)
        .single();
      const oldGallery = (previous?.gallery_paths as string[] | null) ?? [];
      removedPaths.push(...oldGallery.filter((path) => !galleryPaths.includes(path)));

      if (
        previous?.desktop_preview_path &&
        previous.desktop_preview_path !== desktopPreviewPath
      ) {
        removedPaths.push(previous.desktop_preview_path as string);
      }
      if (
        previous?.mobile_preview_path &&
        previous.mobile_preview_path !== mobilePreviewPath
      ) {
        removedPaths.push(previous.mobile_preview_path as string);
      }

      const payload = buildProjectPayload(
        input,
        coverPath,
        desktopPreviewPath,
        mobilePreviewPath,
        galleryPaths
      );

      let { error } = await auth.supabase
        .from("projects")
        .update(payload)
        .eq("id", id);

      if (error && isMissingPreviewColumnError(error.message)) {
        if (desktopPreviewPath || mobilePreviewPath) {
          throw new Error(
            "Run supabase/project-previews.sql in Supabase SQL Editor before saving desktop or mobile preview images."
          );
        }
        const {
          desktop_preview_path: _d,
          mobile_preview_path: _m,
          ...legacyPayload
        } = payload;
        void _d;
        void _m;
        ({ error } = await auth.supabase
          .from("projects")
          .update(legacyPayload)
          .eq("id", id));
      }

      if (error) throw new Error(error.message);
      if (removedPaths.length) {
        await auth.supabase.storage
          .from("project-images")
          .remove([...new Set(removedPaths)]);
      }
      refreshProjectPages(previous?.slug as string | undefined);
      refreshProjectPages(input.slug);
      return NextResponse.json({ success: true });
    } catch (error) {
      if (uploadedPaths.length) {
        await auth.supabase.storage.from("project-images").remove(uploadedPaths);
      }
      throw error;
    }
  } catch (error) {
    const message =
      error instanceof ZodError
        ? error.issues[0]?.message ?? "Check the project fields."
        : error instanceof Error
          ? error.message
          : "Unable to update the project.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const auth = await requireAdminApi(request);
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const { id } = await context.params;
    const { data: project, error: loadError } = await auth.supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();
    if (loadError || !project) throw new Error("Project not found.");

    const { error } = await auth.supabase.from("projects").delete().eq("id", id);
    if (error) throw new Error(error.message);

    const paths = [
      project.cover_image_path as string,
      project.desktop_preview_path as string | undefined,
      project.mobile_preview_path as string | undefined,
      ...((project.gallery_paths as string[] | null) ?? []),
    ].filter((path): path is string => Boolean(path));
    if (paths.length) {
      await auth.supabase.storage.from("project-images").remove(paths);
    }
    refreshProjectPages(project.slug as string | undefined);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to delete the project." },
      { status: 400 }
    );
  }
}
