// "Add a new announcement" page — shows an empty AnnouncementForm.
import { AnnouncementForm } from "../announcement-form";
import { BackLink } from "@/components/admin/back-link";

export default function NewAnnouncementPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Add Announcement</h1>
        <BackLink href="/admin/announcements" label="Back to announcements" />
      </div>
      <AnnouncementForm />
    </div>
  );
}
