// "use server" marks this whole file as Server Actions — functions that run on
// the server and can be called straight from a form's `action`. They handle the
// Create / Update / Delete for gallery images.
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { galleryImageSchema } from "@/lib/validation";
import { parseOptionalDate, parseDisplayOrder } from "@/lib/utilities";
import { hasFile, uploadImage, deleteStoredImage } from "@/lib/storage";

// Every action returns this shape so the form knows if it worked.
type ActionResult = { success: boolean; error?: string };

// Pull the text fields out of the submitted form into a plain object.
// (The image file is handled separately since it's not text.)
function readGalleryForm(formData: FormData) {
  return {
    title: formData.get("title"),
    altText: formData.get("altText"),
    caption: formData.get("caption") ?? "",
    eventDate: parseOptionalDate(formData.get("eventDate")),
    displayOrder: parseDisplayOrder(formData.get("displayOrder")),
  };
}

// Tell Next.js these pages have changed so it re-fetches their data and shows
// the update right away (instead of serving a stale cached version).
function revalidateGallery() {
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidatePath("/");
}

// CREATE: add a new gallery image (requires an uploaded photo).
export async function createGalleryImage(formData: FormData): Promise<ActionResult> {
  // 1. Make sure an admin is logged in.
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  // 2. Check the text fields against the rules in validation.ts.
  const parsed = galleryImageSchema.safeParse(readGalleryForm(formData));
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  // 3. A photo is required when creating.
  const file = formData.get("imageFile");
  if (!hasFile(file)) {
    return { success: false, error: "Choose an image to upload." };
  }

  // 4. Upload the photo to Supabase Storage.

  const upload = await uploadImage(file, "gallery");
  if (!upload.ok) {
    return { success: false, error: upload.error };
  }

  // 5. Save the row, pointing at the uploaded file.
  try {
    await prisma.galleryImage.create({
      data: { ...parsed.data, imageUrl: upload.imageUrl, imagePath: upload.imagePath },
    });
  } catch (error) {
    // If the database write fails, delete the file we just uploaded so it
    // doesn't sit orphaned in the bucket.
    await deleteStoredImage(upload.imagePath);
    throw error;
  }

  // 6. Refresh the pages, then send the admin back to the gallery list.
  revalidateGallery();
  redirect("/admin/gallery");
}

// UPDATE: edit an existing gallery image. Uploading a new photo is optional.
export async function updateGalleryImage(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  const parsed = galleryImageSchema.safeParse(readGalleryForm(formData));
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const existing = await prisma.galleryImage.findUnique({ where: { id } });
  if (!existing) {
    return { success: false, error: "That gallery item no longer exists." };
  }

  // Choosing a file is optional when editing; without one the current image stays.
  const file = formData.get("imageFile");
  let imageUrl = existing.imageUrl;
  let imagePath = existing.imagePath;
  let replacedPath: string | null = null;

  if (hasFile(file)) {
    const upload = await uploadImage(file, "gallery");
    if (!upload.ok) {
      return { success: false, error: upload.error };
    }
    replacedPath = existing.imagePath;
    imageUrl = upload.imageUrl;
    imagePath = upload.imagePath;
  }

  await prisma.galleryImage.update({
    where: { id },
    data: { ...parsed.data, imageUrl, imagePath },
  });

  // Only remove the old file once the row points at the new one.
  await deleteStoredImage(replacedPath);

  revalidateGallery();
  redirect("/admin/gallery");
}

// DELETE: remove a gallery item and its stored photo.
export async function deleteGalleryImage(id: string): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  // Look up the row first so we know which file to remove, then delete both.
  const existing = await prisma.galleryImage.findUnique({ where: { id } });
  await prisma.galleryImage.delete({ where: { id } });
  await deleteStoredImage(existing?.imagePath ?? null);

  revalidateGallery();

  return { success: true };
}
