// Form for adding OR editing a gallery item. If an `item` is passed in we're
// editing; if not, we're creating a new one. The same component handles both.
"use client";

import { useState } from "react";
import type { GalleryImage } from "@prisma/client";
import { createGalleryImage, updateGalleryImage } from "@/actions/gallery-actions";
import { inputClassName, primaryButtonClassName } from "@/components/forms/styles";
import { ImageUploadField } from "@/components/forms/image-upload-field";

export function GalleryForm({ item }: { item?: GalleryImage }) {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleAction(formData: FormData) {
    setError(null);
    setIsSubmitting(true);
    // Pick create vs update based on whether we were given an existing item.
    const result = item
      ? await updateGalleryImage(item.id, formData)
      : await createGalleryImage(formData);
    setIsSubmitting(false);
    // On success the action redirects, so we only handle the error case here.
    if (result && !result.success) {
      setError(result.error ?? "Something went wrong.");
    }
  }

  const eventDateValue = item?.eventDate
    ? new Date(item.eventDate).toISOString().slice(0, 10)
    : "";

  return (
    <form action={handleAction} className="flex flex-col gap-4">
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">Title</label>
        <input id="title" name="title" defaultValue={item?.title} required className={inputClassName} />
      </div>

      <ImageUploadField
        name="imageFile"
        label={item ? "Replace Image (optional)" : "Image"}
        currentImageUrl={item?.imageUrl}
        currentImageAlt={item?.altText}
        required={!item}
        helpText={item ? "Leave empty to keep the current image." : undefined}
      />

      <div>
        <label htmlFor="altText" className="mb-1 block text-sm font-medium">Alt Text</label>
        <input id="altText" name="altText" defaultValue={item?.altText} required className={inputClassName} />
        <p className="mt-1 text-xs text-club-earth">
          Describe the photo for visitors using a screen reader.
        </p>
      </div>
      <div>
        <label htmlFor="caption" className="mb-1 block text-sm font-medium">Caption (optional)</label>
        <input id="caption" name="caption" defaultValue={item?.caption ?? ""} className={inputClassName} />
      </div>
      <div>
        <label htmlFor="eventDate" className="mb-1 block text-sm font-medium">Event Date (optional)</label>
        <input id="eventDate" name="eventDate" type="date" defaultValue={eventDateValue} className={inputClassName} />
      </div>
      <div>
        <label htmlFor="displayOrder" className="mb-1 block text-sm font-medium">Display Order</label>
        <input id="displayOrder" name="displayOrder" type="number" defaultValue={item?.displayOrder ?? 0} required className={inputClassName} />
      </div>

      {error && (
        <p role="alert" className="text-sm text-club-orange-dark">
          {error}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className={`self-start ${primaryButtonClassName} disabled:opacity-60`}>
        {isSubmitting ? "Uploading…" : item ? "Save Changes" : "Create Gallery Item"}
      </button>
    </form>
  );
}
