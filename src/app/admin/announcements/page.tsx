// Admin announcements list with Edit/Delete and an "add new" link.
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteAnnouncement } from "@/actions/announcement-actions";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { BackLink } from "@/components/admin/back-link";

export const dynamic = "force-dynamic";

export default async function AdminAnnouncementsPage() {
  const announcements = await prisma.announcement.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl">Announcements</h1>
        <div className="flex flex-wrap items-center gap-3">
          <BackLink href="/admin" label="Back to dashboard" />
          <Link href="/admin/announcements/new" className="whitespace-nowrap bg-club-orange-dark px-4 py-2 font-display text-sm uppercase tracking-wider text-white hover:bg-club-orange">
            Add Announcement
          </Link>
        </div>
      </div>
      {announcements.length === 0 ? (
        <p className="text-club-earth">No announcements yet. Add your first one above.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {announcements.map((announcement) => (
            <li key={announcement.id} className="flex flex-col gap-3 border border-club-earth-light border-l-4 border-l-club-orange bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{announcement.title}</p>
                <p className="text-sm text-club-earth">
                  {announcement.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex gap-3">
                <Link href={`/admin/announcements/${announcement.id}/edit`} className="text-sm text-club-orange-dark underline">
                  Edit
                </Link>
                <ConfirmDeleteButton
                  id={announcement.id}
                  confirmLabel={`Delete "${announcement.title}"? This cannot be undone.`}
                  deleteAction={deleteAnnouncement}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
