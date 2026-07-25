import { createClient } from "@supabase/supabase-js";

/**
 * Supabase Storage helpers for gallery images.
 *
 * These calls use the Supabase secret key (`sb_secret_...`, previously called
 * the service_role key), which bypasses row-level security. This module must
 * therefore only ever be imported by server code (Server Actions and Route
 * Handlers). That is why uploads go through a Server Action rather than being
 * posted to Supabase directly from the browser.
 */

// Biggest image we allow (5 MB). Keep next.config.ts bodySizeLimit above this.
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

// The image types we accept, mapped to the file extension we save them as.
const ALLOWED_TYPES = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
]);

export const ACCEPTED_IMAGE_TYPES = [...ALLOWED_TYPES.keys()].join(",");
export const MAX_FILE_MB = MAX_FILE_BYTES / 1024 / 1024;

function getBucket() {
  return process.env.SUPABASE_STORAGE_BUCKET ?? "gallery";
}

function getClient() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error(
      "Image uploads are not configured. Set SUPABASE_URL and SUPABASE_SECRET_KEY."
    );
  }

  // No session persistence: this client is short-lived and server-only.
  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** True when the form actually contained a chosen file. */
export function hasFile(value: FormDataEntryValue | null): value is File {
  return value instanceof File && value.size > 0;
}

export type UploadResult =
  | { ok: true; imageUrl: string; imagePath: string }
  | { ok: false; error: string };

/** Folders inside the bucket, one per kind of image the admin can upload. */
export type ImageFolder = "gallery" | "home";

/**
 * Validates and uploads one image, returning both the public URL to render and
 * the object path so the file can be removed later.
 */
export async function uploadImage(file: File, folder: ImageFolder): Promise<UploadResult> {
  const extension = ALLOWED_TYPES.get(file.type);
  if (!extension) {
    return { ok: false, error: "Image must be a JPG, PNG, WebP, or GIF file." };
  }
  if (file.size > MAX_FILE_BYTES) {
    return { ok: false, error: `Image must be smaller than ${MAX_FILE_MB} MB.` };
  }

  // Random name avoids collisions and stops a filename from leaking anything.
  const objectPath = `${folder}/${crypto.randomUUID()}.${extension}`;

  let supabase;
  try {
    supabase = getClient();
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Upload failed." };
  }

  const bucket = getBucket();
  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(objectPath, file, { contentType: file.type, upsert: false });

  if (uploadError) {
    const missingBucket = /bucket not found/i.test(uploadError.message);
    return {
      ok: false,
      error: missingBucket
        ? `Storage bucket "${bucket}" was not found. Create it in Supabase first.`
        : `Upload failed: ${uploadError.message}`,
    };
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(objectPath);
  return { ok: true, imageUrl: data.publicUrl, imagePath: objectPath };
}

/**
 * Best-effort removal of a stored object. A failure here must not block the
 * database change the caller is making, so it only logs.
 */
export async function deleteStoredImage(imagePath: string | null): Promise<void> {
  if (!imagePath) return;

  try {
    const supabase = getClient();
    const { error } = await supabase.storage.from(getBucket()).remove([imagePath]);
    if (error) {
      console.error(`Could not remove ${imagePath} from storage:`, error.message);
    }
  } catch (error) {
    console.error("Storage cleanup skipped:", error);
  }
}
