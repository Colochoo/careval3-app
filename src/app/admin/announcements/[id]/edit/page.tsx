// "Edit announcement" page — looks up the announcement by its id from the URL
// and pre-fills the form; 404s if it doesn't exist.
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AnnouncementForm } from "../../announcement-form";
import { BackLink } from "@/components/admin/back-link";

export const dynamic = "force-dynamic";

export default async function EditAnnouncementPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const announcement = await prisma.announcement.findUnique({ where: { id } });
  if (!announcement) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Edit Announcement</h1>
        <BackLink href="/admin/announcements" label="Back to announcements" />
      </div>
      <AnnouncementForm announcement={announcement} />
    </div>
  );
}
