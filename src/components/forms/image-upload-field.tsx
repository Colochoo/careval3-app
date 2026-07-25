"use client";

import { useState } from "react";
import Image from "next/image";

const ACCEPTED = "image/jpeg,image/png,image/webp,image/gif";
const MAX_MB = 5;

/**
 * File picker for admin image uploads, with a thumbnail of either the image
 * already saved or the one just chosen. Shared by the gallery and home forms.
 */
export function ImageUploadField({
  name,
  label,
  currentImageUrl,
  currentImageAlt,
  required = false,
  helpText,
}: {
  name: string;
  label: string;
  currentImageUrl?: string | null;
  currentImageAlt?: string;
  required?: boolean;
  helpText?: string;
}) {
  // Holds a temporary in-browser URL for the file the admin just picked, so we
  // can show a preview before it's uploaded.
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Runs when a file is chosen. URL.createObjectURL makes a throwaway link to
  // the local file just for previewing it on screen.
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  }

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
      </label>

      {(previewUrl || currentImageUrl) && (
        <div className="mb-2 flex items-start gap-3">
          {previewUrl ? (
            // Object URLs cannot go through the image optimizer.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Preview of the image you selected"
              className="h-24 w-32 border border-club-earth-light object-cover"
            />
          ) : (
            <Image
              src={currentImageUrl!}
              alt={currentImageAlt ?? "Current image"}
              width={128}
              height={96}
              className="h-24 w-32 border border-club-earth-light object-cover"
            />
          )}
          <p className="text-sm text-club-earth">
            {previewUrl ? "New image, not saved yet." : "Current image."}
          </p>
        </div>
      )}

      <input
        id={name}
        name={name}
        type="file"
        accept={ACCEPTED}
        required={required}
        onChange={handleChange}
        className="block w-full text-sm file:mr-3 file:border file:border-club-charcoal file:bg-club-bg file:px-3 file:py-1.5 file:font-display file:text-xs file:uppercase file:tracking-wider file:text-club-charcoal hover:file:border-club-orange-dark hover:file:text-club-orange-dark"
      />
      <p className="mt-1 text-xs text-club-earth">
        JPG, PNG, WebP, or GIF. Up to {MAX_MB} MB.
        {helpText ? ` ${helpText}` : ""}
      </p>
    </div>
  );
}
