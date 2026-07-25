// Server Actions for announcements: create, update, delete.
// Same pattern as the other action files — check login, validate, save.
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { announcementSchema } from "@/lib/validation";
import { parseOptionalDate } from "@/lib/utilities";

type ActionResult = { success: boolean; error?: string };

// Read the form fields. A checkbox sends "on" when ticked, so we turn that into
// a real true/false for the "published" flag.
function readAnnouncementForm(formData: FormData) {
  return {
    title: formData.get("title"),
    summary: formData.get("summary"),
    content: formData.get("content"),
    eventDate: parseOptionalDate(formData.get("eventDate")),
    location: formData.get("location") ?? "",
    published: formData.get("published") === "on",
  };
}

// CREATE a new announcement.
export async function createAnnouncement(formData: FormData): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  const parsed = announcementSchema.safeParse(readAnnouncementForm(formData));
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  await prisma.announcement.create({ data: parsed.data });

  revalidatePath("/announcements");
  revalidatePath("/");
  revalidatePath("/admin/announcements");
  redirect("/admin/announcements");
}

// UPDATE an existing announcement (found by its id).
export async function updateAnnouncement(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  const parsed = announcementSchema.safeParse(readAnnouncementForm(formData));
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  await prisma.announcement.update({ where: { id }, data: parsed.data });

  revalidatePath("/announcements");
  revalidatePath("/");
  revalidatePath("/admin/announcements");
  redirect("/admin/announcements");
}

// DELETE an announcement.
export async function deleteAnnouncement(id: string): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  await prisma.announcement.delete({ where: { id } });

  revalidatePath("/announcements");
  revalidatePath("/");
  revalidatePath("/admin/announcements");

  return { success: true };
}
