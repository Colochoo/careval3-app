// Form for adding OR editing an announcement (create when no `announcement` is
// passed, edit when one is).
"use client";

import { useState } from "react";
import type { Announcement } from "@prisma/client";
import { createAnnouncement, updateAnnouncement } from "@/actions/announcement-actions";
import { inputClassName, primaryButtonClassName } from "@/components/forms/styles";

export function AnnouncementForm({ announcement }: { announcement?: Announcement }) {
  const [error, setError] = useState<string | null>(null);

  async function handleAction(formData: FormData) {
    setError(null);
    const result = announcement
      ? await updateAnnouncement(announcement.id, formData)
      : await createAnnouncement(formData);
    if (result && !result.success) {
      setError(result.error ?? "Something went wrong.");
    }
  }

  const eventDateValue = announcement?.eventDate
    ? new Date(announcement.eventDate).toISOString().slice(0, 16)
    : "";

  return (
    <form action={handleAction} className="flex flex-col gap-4">
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">Title</label>
        <input id="title" name="title" defaultValue={announcement?.title} required className={inputClassName} />
      </div>
      <div>
        <label htmlFor="summary" className="mb-1 block text-sm font-medium">Short Summary</label>
        <input id="summary" name="summary" defaultValue={announcement?.summary} required className={inputClassName} />
      </div>
      <div>
        <label htmlFor="content" className="mb-1 block text-sm font-medium">Full Content</label>
        <textarea id="content" name="content" defaultValue={announcement?.content} required rows={6} className={inputClassName} />
      </div>
      <div>
        <label htmlFor="eventDate" className="mb-1 block text-sm font-medium">Event Date/Time (optional)</label>
        <input id="eventDate" name="eventDate" type="datetime-local" defaultValue={eventDateValue} className={inputClassName} />
      </div>
      <div>
        <label htmlFor="location" className="mb-1 block text-sm font-medium">Location (optional)</label>
        <input id="location" name="location" defaultValue={announcement?.location ?? ""} className={inputClassName} />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="published" defaultChecked={announcement?.published ?? true} />
        Published
      </label>
      {error && (
        <p role="alert" className="text-sm text-club-orange-dark">
          {error}
        </p>
      )}
      <button type="submit" className={`self-start ${primaryButtonClassName}`}>
        {announcement ? "Save Changes" : "Create Announcement"}
      </button>
    </form>
  );
}
