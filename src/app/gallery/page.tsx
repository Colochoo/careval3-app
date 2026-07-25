// Public Photo Gallery page — shows every gallery image in the admin's order.
import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic"; // always show the latest photos

export default async function GalleryPage() {
  // Grab all gallery images, ordered by the displayOrder number set in admin.
  const items = await prisma.galleryImage.findMany({ orderBy: { displayOrder: "asc" } });

  return (
    <main id="main-content">
      <div className="border-b border-club-earth-light bg-white px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <span className="kicker">Ride Log</span>
          <h1 className="mt-4 text-4xl sm:text-5xl">Photo Gallery</h1>
          <p className="mt-3 max-w-lg text-club-earth">
            Moments from our rides, workshops, and meetups.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 py-10">
        {items.length === 0 ? (
          <p className="text-club-earth">No photos yet — check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <figure key={item.id} className="club-card club-card-hover p-0">
                <Image
                  src={item.imageUrl}
                  alt={item.altText}
                  width={400}
                  height={300}
                  className="h-56 w-full border-b border-club-earth-light object-cover"
                />
                <figcaption className="p-4">
                  <p className="font-display uppercase tracking-wide">{item.title}</p>
                  {item.caption && <p className="mt-1 text-sm text-club-earth">{item.caption}</p>}
                  {item.eventDate && (
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-club-orange-dark">
                      {new Date(item.eventDate).toLocaleDateString()}
                    </p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
