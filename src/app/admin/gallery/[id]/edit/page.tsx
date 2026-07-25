// "Edit a gallery item" page. The [id] in the folder name is the item's id from
// the URL; we look it up and pre-fill the form with it.
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { GalleryForm } from "../../gallery-form";
import { BackLink } from "@/components/admin/back-link";

export const dynamic = "force-dynamic";

export default async function EditGalleryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.galleryImage.findUnique({ where: { id } });
  // If nothing matches that id, show the standard 404 page.
  if (!item) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Edit Gallery Item</h1>
        <BackLink href="/admin/gallery" label="Back to gallery" />
      </div>
      <GalleryForm item={item} />
    </div>
  );
}
