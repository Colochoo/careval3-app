// "Add a new gallery item" page — just shows an empty GalleryForm.
import { GalleryForm } from "../gallery-form";
import { BackLink } from "@/components/admin/back-link";

export default function NewGalleryItemPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Add Gallery Item</h1>
        <BackLink href="/admin/gallery" label="Back to gallery" />
      </div>
      <GalleryForm />
    </div>
  );
}
