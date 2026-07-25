// Admin gallery list: shows every item with Edit/Delete buttons, plus a link
// to add a new one. (Unlike the public page, this shows items regardless.)
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteGalleryImage } from "@/actions/gallery-actions";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { BackLink } from "@/components/admin/back-link";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const items = await prisma.galleryImage.findMany({ orderBy: { displayOrder: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl">Gallery</h1>
        <div className="flex flex-wrap items-center gap-3">
          <BackLink href="/admin" label="Back to dashboard" />
          <Link href="/admin/gallery/new" className="whitespace-nowrap bg-club-orange-dark px-4 py-2 font-display text-sm uppercase tracking-wider text-white hover:bg-club-orange">
            Add Gallery Item
          </Link>
        </div>
      </div>
      {items.length === 0 ? (
        <p className="text-club-earth">No gallery items yet. Add your first one above.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.id} className="flex flex-col gap-3 border border-club-earth-light border-l-4 border-l-club-orange bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-club-earth">Order: {item.displayOrder}</p>
              </div>
              <div className="flex gap-3">
                <Link href={`/admin/gallery/${item.id}/edit`} className="text-sm text-club-orange-dark underline">
                  Edit
                </Link>
                <ConfirmDeleteButton
                  id={item.id}
                  confirmLabel={`Delete "${item.title}"? This cannot be undone.`}
                  deleteAction={deleteGalleryImage}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
