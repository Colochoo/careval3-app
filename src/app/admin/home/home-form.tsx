// The big form for editing the home page: hero text/image, intro, mission,
// membership, contact, and the "Where We Ride" places.
"use client";

import { useState } from "react";
import { updateHomeContent } from "@/actions/home-actions";
import type { HomeContent } from "@prisma/client";
import { inputClassName, primaryButtonClassName } from "@/components/forms/styles";
import { ImageUploadField } from "@/components/forms/image-upload-field";
import { RIDING_SPOT_COUNT, type RidingSpot } from "@/lib/validation";

// The stored ridingSpots column is JSON, so normalize it into a fixed-length
// list of spots the form can render one row per entry.
function toSpotList(value: HomeContent["ridingSpots"] | undefined): RidingSpot[] {
  const stored = Array.isArray(value) ? (value as unknown as RidingSpot[]) : [];
  return Array.from({ length: RIDING_SPOT_COUNT }, (_, i) => ({
    name: stored[i]?.name ?? "",
    location: stored[i]?.location ?? "",
    url: stored[i]?.url ?? "",
  }));
}

export function HomeForm({ homeContent }: { homeContent: HomeContent | null }) {
  const spots = toSpotList(homeContent?.ridingSpots);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Runs on submit: call the Server Action, then show a success or error note.
  async function handleAction(formData: FormData) {
    setMessage(null);
    setError(null);
    const result = await updateHomeContent(formData);
    if (result.success) {
      setMessage("Home content saved.");
    } else {
      setError(result.error ?? "Something went wrong.");
    }
  }

  // Little helper that builds one labeled text input (or textarea), pre-filled
  // with the current value, so we don't repeat the same markup 9 times below.
  const field = (
    name: keyof HomeContent,
    label: string,
    type: "input" | "textarea" = "input",
    required = true
  ) => {
    const defaultValue = (homeContent?.[name] as string) ?? "";
    return (
      <div key={name}>
        <label htmlFor={name} className="mb-1 block text-sm font-medium">
          {label}
        </label>
        {type === "textarea" ? (
          <textarea
            id={name}
            name={name}
            defaultValue={defaultValue}
            rows={4}
            required={required}
            className={inputClassName}
          />
        ) : (
          <input
            id={name}
            name={name}
            defaultValue={defaultValue}
            required={required}
            className={inputClassName}
          />
        )}
      </div>
    );
  };

  return (
    <form action={handleAction} className="flex flex-col gap-4">
      {field("clubName", "Club Name")}
      {field("heroTitle", "Hero Title")}
      {field("heroSubtitle", "Hero Subtitle")}
      <ImageUploadField
        name="heroImageFile"
        label="Hero Image"
        currentImageUrl={homeContent?.heroImageUrl}
        currentImageAlt="Current hero image"
        helpText="Leave empty to keep the current image."
      />

      {field("introductionTitle", "Introduction Title")}
      {field("introductionText", "Introduction Text", "textarea")}
      {field("missionTitle", "Mission Title")}
      {field("missionText", "Mission Text", "textarea")}
      {field("membershipText", "Membership Information", "textarea")}
      {field("contactText", "Meeting / Contact Information", "textarea")}

      <fieldset className="mt-2 flex flex-col gap-4 border border-club-earth-light p-4">
        <legend className="px-2 font-display text-sm uppercase tracking-wider text-club-earth">
          Where We Ride — Places
        </legend>
        {spots.map((spot, i) => (
          <div key={i} className="flex flex-col gap-3 border-b border-club-earth-light/60 pb-4 last:border-b-0 last:pb-0">
            <p className="font-display text-xs uppercase tracking-wider text-club-charcoal">
              Place {i + 1}
            </p>
            <div>
              <label htmlFor={`spot${i}Name`} className="mb-1 block text-sm font-medium">
                Name
              </label>
              <input
                id={`spot${i}Name`}
                name={`spot${i}Name`}
                defaultValue={spot.name}
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor={`spot${i}Location`} className="mb-1 block text-sm font-medium">
                Location
              </label>
              <input
                id={`spot${i}Location`}
                name={`spot${i}Location`}
                defaultValue={spot.location}
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor={`spot${i}Url`} className="mb-1 block text-sm font-medium">
                Link URL (optional)
              </label>
              <input
                id={`spot${i}Url`}
                name={`spot${i}Url`}
                type="url"
                inputMode="url"
                placeholder="https://…"
                defaultValue={spot.url}
                className={inputClassName}
              />
            </div>
          </div>
        ))}
        <p className="text-xs text-club-earth">
          Leave all three fields of a place empty to remove it from the home page.
        </p>
      </fieldset>

      {message && (
        <p aria-live="polite" className="text-sm text-club-success">
          {message}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-club-orange-dark">
          {error}
        </p>
      )}
      <button type="submit" className={`self-start ${primaryButtonClassName}`}>
        Save Changes
      </button>
    </form>
  );
}
