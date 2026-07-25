// Validation rules for every form in the app, using the Zod library.
// A "schema" describes what valid data looks like (required, max length, etc.).
// The Server Actions run .safeParse() on form data against these before saving,
// so bad input is rejected on the server — not just in the browser.
import { z } from "zod";

// Login form: needs a real email and a non-empty password.
export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

// All the editable text on the home page.

export const homeContentSchema = z.object({
  clubName: z.string().trim().min(1, "Club name is required.").max(120),
  heroTitle: z.string().trim().min(1, "Hero title is required.").max(160),
  heroSubtitle: z.string().trim().min(1, "Hero subtitle is required.").max(200),
  // heroImageUrl is not listed here: the hero image arrives as an uploaded file
  // and is validated in src/lib/storage.ts, same as gallery images.
  introductionTitle: z.string().trim().min(1).max(160),
  introductionText: z.string().trim().min(1, "Introduction text is required."),
  missionTitle: z.string().trim().min(1).max(160),
  missionText: z.string().trim().min(1, "Mission text is required."),
  membershipText: z.string().trim().min(1, "Membership information is required."),
  contactText: z.string().trim().min(1, "Contact information is required."),
});

// One "Where We Ride" spot. The URL is optional; when present it must be valid.
export const ridingSpotSchema = z.object({
  name: z.string().trim().min(1, "Each place needs a name.").max(120),
  location: z.string().trim().min(1, "Each place needs a location.").max(200),
  url: z
    .url("Enter a valid link starting with http:// or https://")
    .max(500)
    .or(z.literal("")),
});

export type RidingSpot = z.infer<typeof ridingSpotSchema>;

export const ridingSpotsSchema = z.array(ridingSpotSchema);

// The home form always renders this many "Where We Ride" rows.
export const RIDING_SPOT_COUNT = 4;

// The image itself is validated in src/lib/storage.ts, since it arrives as an
// uploaded file rather than a text field.
export const galleryImageSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(160),
  altText: z.string().trim().min(1, "Alt text is required.").max(300),
  caption: z.string().trim().max(300).optional().or(z.literal("")),
  eventDate: z.date().optional(),
  displayOrder: z.number().int("Display order must be a whole number."),
});

// Announcement fields. "published" decides if it shows on the public site.
export const announcementSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(160),
  summary: z.string().trim().min(1, "Summary is required.").max(300),
  content: z.string().trim().min(1, "Content is required."),
  eventDate: z.date().optional(),
  location: z.string().trim().max(200).optional().or(z.literal("")),
  published: z.boolean(),
});

// Article fields. Articles are plain text only — no images.
export const articleSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(160),
  excerpt: z.string().trim().min(1, "Excerpt is required.").max(400),
  content: z.string().trim().min(1, "Article content is required."),
  published: z.boolean(),
  publishedAt: z.date().optional(),
});
