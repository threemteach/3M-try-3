import { randomUUID } from "crypto";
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

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdminApi(request);
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const formData = await request.formData();
    const input = parseProjectFormData(formData);
    const coverFile = formData.get("coverImage");
    if (!(coverFile instanceof File) || coverFile.size === 0) {
      return NextResponse.json({ error: "A cover image is required." }, { status: 400 });
    }

    const folder = `${input.slug}-${randomUUID()}`;
    const uploadedPaths: string[] = [];

    try {
      const coverPath = await uploadProjectImage(auth.supabase, coverFile, folder);
      uploadedPaths.push(coverPath);

      const unusedRemoved: string[] = [];
      const desktopPreviewPath = await resolveOptionalImage(
        auth.supabase,
        formData.get("desktopPreviewImage"),
        null,
        folder,
        uploadedPaths,
        unusedRemoved
      );
      const mobilePreviewPath = await resolveOptionalImage(
        auth.supabase,
        formData.get("mobilePreviewImage"),
        null,
        folder,
        uploadedPaths,
        unusedRemoved
      );

      const galleryFiles = formData
        .getAll("galleryImages")
        .filter((item): item is File => item instanceof File && item.size > 0);
      if (galleryFiles.length > 12) {
        throw new Error("Upload no more than 12 gallery images.");
      }

      const galleryPaths: string[] = [];
      for (const file of galleryFiles) {
        const path = await uploadProjectImage(auth.supabase, file, folder);
        uploadedPaths.push(path);
        galleryPaths.push(path);
      }

      const payload = buildProjectPayload(
        input,
        coverPath,
        desktopPreviewPath,
        mobilePreviewPath,
        galleryPaths
      );

      let { data, error } = await auth.supabase
        .from("projects")
        .insert(payload)
        .select("id, slug")
        .single();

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
        ({ data, error } = await auth.supabase
          .from("projects")
          .insert(legacyPayload)
          .select("id, slug")
          .single());
      }

      if (error) throw new Error(error.message);
      refreshProjectPages(input.slug);
      return NextResponse.json({ project: data }, { status: 201 });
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
          : "Unable to create the project.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
