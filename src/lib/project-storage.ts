import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import type { ProjectInput } from "@/lib/project-validation";
import { validateImage } from "@/lib/project-validation";

type SupabaseServerClient = Awaited<
  ReturnType<typeof import("@/lib/supabase/server").createClient>
>;

const PROJECT_IMAGE_BUCKET = "project-images";

function safeExtension(file: File) {
  const byType: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/avif": "avif",
  };
  return byType[file.type] ?? "bin";
}

/** Uploads a validated project image into Supabase Storage and returns its path. */
export async function uploadProjectImage(
  supabase: SupabaseServerClient,
  file: File,
  folder: string
) {
  validateImage(file);
  const path = `${folder}/${randomUUID()}.${safeExtension(file)}`;
  const { error } = await supabase.storage
    .from(PROJECT_IMAGE_BUCKET)
    .upload(path, file, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });
  if (error) throw new Error(`Image upload failed: ${error.message}`);
  return path;
}

/** Replaces an optional single image slot when a new file is uploaded. */
export async function resolveOptionalImage(
  supabase: SupabaseServerClient,
  file: FormDataEntryValue | null,
  existingPath: string | null,
  folder: string,
  uploadedPaths: string[],
  removedPaths: string[]
) {
  if (file instanceof File && file.size > 0) {
    const newPath = await uploadProjectImage(supabase, file, folder);
    uploadedPaths.push(newPath);
    if (existingPath) removedPaths.push(existingPath);
    return newPath;
  }
  return existingPath ?? "";
}

/** Builds the database column payload for creating or updating a project row. */
export function buildProjectPayload(
  input: ProjectInput,
  coverPath: string,
  desktopPreviewPath: string,
  mobilePreviewPath: string,
  galleryPaths: string[]
) {
  return {
    slug: input.slug,
    title: input.title,
    category: input.category,
    description: input.description,
    long_description: input.longDescription,
    cover_image_path: coverPath,
    desktop_preview_path: desktopPreviewPath,
    mobile_preview_path: mobilePreviewPath,
    gallery_paths: galleryPaths,
    tags: input.tags,
    features: input.features,
    description_ar: input.descriptionAr,
    long_description_ar: input.longDescriptionAr,
    features_ar: input.featuresAr,
    live_url: input.liveUrl,
    completion_date: input.completionDate,
    client: input.client,
    display_order: input.displayOrder,
    is_published: input.isPublished,
  };
}

/** Detects schema errors caused by running before the preview columns migration. */
export function isMissingPreviewColumnError(message: string) {
  return (
    message.includes("desktop_preview_path") ||
    message.includes("mobile_preview_path")
  );
}

/** Revalidates English and Arabic public routes affected by project updates. */
export function refreshProjectPages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/ar");
  revalidatePath("/projects");
  revalidatePath("/ar/projects");
  revalidatePath("/sitemap.xml");
  if (slug) {
    revalidatePath(`/projects/${slug}`);
    revalidatePath(`/ar/projects/${slug}`);
  }
}
