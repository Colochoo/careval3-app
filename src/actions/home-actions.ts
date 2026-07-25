// Server Action for the home page editor. The home page is a single database
// row, so there's just one action here: update (or create it if missing).
"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { homeContentSchema, ridingSpotsSchema, RIDING_SPOT_COUNT } from "@/lib/validation";
import { hasFile, uploadImage, deleteStoredImage } from "@/lib/storage";

// Pulls the fixed set of spot fields (spot0Name, spot0Location, spot0Url, …)
// out of the form and drops any row left completely blank.
function readRidingSpots(formData: FormData) {
  const spots = [];
  for (let i = 0; i < RIDING_SPOT_COUNT; i++) {
    const name = (formData.get(`spot${i}Name`) as string | null)?.trim() ?? "";
    const location = (formData.get(`spot${i}Location`) as string | null)?.trim() ?? "";
    const url = (formData.get(`spot${i}Url`) as string | null)?.trim() ?? "";
    if (name || location || url) {
      spots.push({ name, location, url });
    }
  }
  return spots;
}

export async function updateHomeContent(
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  // Validate the main text fields.
  const parsed = homeContentSchema.safeParse({
    clubName: formData.get("clubName"),
    heroTitle: formData.get("heroTitle"),
    heroSubtitle: formData.get("heroSubtitle"),
    introductionTitle: formData.get("introductionTitle"),
    introductionText: formData.get("introductionText"),
    missionTitle: formData.get("missionTitle"),
    missionText: formData.get("missionText"),
    membershipText: formData.get("membershipText"),
    contactText: formData.get("contactText"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  // Validate the "Where We Ride" spots too.
  const parsedSpots = ridingSpotsSchema.safeParse(readRidingSpots(formData));
  if (!parsedSpots.success) {
    return {
      success: false,
      error: parsedSpots.error.issues[0]?.message ?? "Check the riding places.",
    };
  }

  // There should only ever be one home row; grab it if it exists.
  const existing = await prisma.homeContent.findFirst();

  // Choosing a file is optional; without one the current hero image stays.
  const file = formData.get("heroImageFile");
  let heroImageUrl = existing?.heroImageUrl ?? null;
  let heroImagePath = existing?.heroImagePath ?? null;
  let replacedPath: string | null = null;

  if (hasFile(file)) {
    const upload = await uploadImage(file, "home");
    if (!upload.ok) {
      return { success: false, error: upload.error };
    }
    replacedPath = heroImagePath;
    heroImageUrl = upload.imageUrl;
    heroImagePath = upload.imagePath;
  }

  const data = {
    ...parsed.data,
    heroImageUrl,
    heroImagePath,
    ridingSpots: parsedSpots.data,
  };

  // Update the existing row, or create the first one if none exists yet.
  try {
    if (existing) {
      await prisma.homeContent.update({ where: { id: existing.id }, data });
    } else {
      await prisma.homeContent.create({ data });
    }
  } catch {
    // Roll back the just-uploaded file so the bucket doesn't collect orphans.
    if (heroImagePath && heroImagePath !== existing?.heroImagePath) {
      await deleteStoredImage(heroImagePath);
    }
    return { success: false, error: "Could not save home content. Please try again." };
  }

  // Only remove the previous file once the row points at the new one.
  await deleteStoredImage(replacedPath);

  revalidatePath("/");
  revalidatePath("/admin/home");

  return { success: true };
}
