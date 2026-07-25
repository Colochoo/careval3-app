// The public home page. It's a Server Component, so it can read from the
// database directly before sending HTML to the browser.
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import type { RidingSpot } from "@/lib/validation";

// "force-dynamic" tells Next.js to render this fresh on every request instead
// of caching it at build time — important so it always shows the latest content
// and so `next build` doesn't need a database connection.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Fetch everything the page needs at once. Promise.all runs these four
  // database queries in parallel (faster than one after another).
  const [homeContent, recentAnnouncements, recentArticles, recentGalleryItems] =
    await Promise.all([
      prisma.homeContent.findFirst(), // the single home-content row
      prisma.announcement.findMany({
        where: { published: true }, // only published ones show publicly
        orderBy: { createdAt: "desc" }, // newest first
        take: 3, // just a preview of 3
      }),
      prisma.article.findMany({
        where: { published: true },
        orderBy: { publishedAt: "desc" },
        take: 3,
      }),
      prisma.galleryImage.findMany({
        orderBy: { displayOrder: "asc" }, // admin-chosen order
        take: 4,
      }),
    ]);

  // If the seed hasn't been run yet there's no content — show a simple message
  // instead of crashing.
  if (!homeContent) {
    return (
      <main id="main-content" className="mx-auto max-w-3xl px-6 py-12">
        <p>Home page content has not been set up yet.</p>
      </main>
    );
  }

  // ridingSpots is a JSON column; treat it as an array of spots (empty if unset).
  const ridingSpots = (
    Array.isArray(homeContent.ridingSpots) ? homeContent.ridingSpots : []
  ) as unknown as RidingSpot[];

  return (
    <main id="main-content" className="flex flex-col">
      {/* Full-bleed hero. The photo is composed with open sky on the left, so the
          copy sits in that negative space and a warm scrim keeps it legible. */}
      <section className="relative isolate flex min-h-[540px] items-center overflow-hidden border-b border-club-earth-light sm:min-h-[620px]">
        {homeContent.heroImageUrl && (
          <>
            <Image
              src={homeContent.heroImageUrl}
              alt=""
              fill
              sizes="100vw"
              priority
              className="-z-20 object-cover object-[72%_center]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-club-bg via-club-bg/85 to-club-bg/10 sm:bg-gradient-to-r sm:from-club-bg sm:via-club-bg/75 sm:to-transparent"
            />
          </>
        )}

        <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
          <div className="max-w-xl">
            <h1 className="text-4xl leading-[1.02] drop-shadow-sm sm:text-6xl sm:leading-[0.95] lg:text-7xl">
              {homeContent.heroTitle}
            </h1>
            <p className="mt-4 max-w-md text-base text-club-earth sm:mt-5 sm:text-xl">
              {homeContent.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/announcements"
                className="bg-club-orange-dark px-6 py-3 font-display text-sm uppercase tracking-wider text-white transition-colors hover:bg-club-orange"
              >
                Upcoming Rides
              </Link>
              <Link
                href="/gallery"
                className="border border-club-charcoal bg-club-bg/70 px-6 py-3 font-display text-sm uppercase tracking-wider text-club-charcoal transition-colors hover:border-club-orange-dark hover:text-club-orange-dark"
              >
                See the Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="tread-rule text-club-earth-light" />

      {/* Intro + mission — two numbered blocks of editable text. */}
      <section className="mx-auto grid max-w-5xl gap-10 px-6 py-14 sm:grid-cols-2">
        <div className="flex gap-4">
          <span className="section-tag">01</span>
          <div>
            <h2 className="text-2xl">{homeContent.introductionTitle}</h2>
            <p className="mt-3 whitespace-pre-wrap text-club-earth">
              {homeContent.introductionText}
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="section-tag">02</span>
          <div>
            <h2 className="text-2xl">{homeContent.missionTitle}</h2>
            <p className="mt-3 whitespace-pre-wrap text-club-earth">{homeContent.missionText}</p>
          </div>
        </div>
      </section>

      {/* Membership + meeting/contact info. */}
      <section className="bg-club-earth-light/40">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 sm:grid-cols-2">
          <div className="flex gap-4">
            <span className="section-tag">03</span>
            <div>
              <h2 className="text-2xl">Membership</h2>
              <p className="mt-3 whitespace-pre-wrap text-club-earth">
                {homeContent.membershipText}
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="section-tag">04</span>
            <div>
              <h2 className="text-2xl">Meetings &amp; Contact</h2>
              <p className="mt-3 whitespace-pre-wrap text-club-earth">{homeContent.contactText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width orange band with translucent-white cells for the ride spots. */}
      {ridingSpots.length > 0 && (
      <section className="bg-club-orange">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="mb-3 flex items-center gap-3">
            {/* Decorative motocross mark; the heading already names the section. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/place-ride-icon.svg"
              alt=""
              aria-hidden="true"
              className="h-9 w-auto brightness-0 invert"
            />
            <h2 className="text-2xl text-white">Where We Ride</h2>
          </div>
          <p className="mb-8 max-w-2xl text-white/90">
            These are the tracks and parks we head to most often for group rides and events.
            Check the announcements page or our Discord for which one we&apos;re meeting at next.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {ridingSpots.map((spot, i) => (
              <li key={`${spot.name}-${i}`} className="bg-white/50 p-5">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <h3 className="text-xl text-club-charcoal">{spot.name}</h3>
                  {spot.url && (
                    <a
                      href={spot.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-xs uppercase tracking-wider text-club-orange-dark hover:text-club-charcoal"
                    >
                      Get directions ↗
                    </a>
                  )}
                </div>
                <p className="mt-3 text-club-charcoal">{spot.location}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      {/* Preview of the 3 most recent announcements, linking to the full page. */}
      <section className="mx-auto w-full max-w-5xl px-6 py-14">
        <div className="mb-6 flex items-center justify-between border-b border-club-earth-light pb-3">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/announcement-icon.svg" alt="" aria-hidden="true" className="h-7 w-auto brightness-0 opacity-80" />
            <h2 className="text-2xl">Recent Announcements</h2>
          </div>
          <Link
            href="/announcements"
            className="font-display text-sm uppercase tracking-wider text-club-orange-dark hover:text-club-orange"
          >
            View all ↗
          </Link>
        </div>
        {recentAnnouncements.length === 0 ? (
          <p className="text-club-earth">No announcements yet.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-3">
            {recentAnnouncements.map((announcement) => (
              <li
                key={announcement.id}
                className="club-card club-card-hover border-l-4 border-l-club-orange"
              >
                <h3 className="font-display uppercase tracking-wide">{announcement.title}</h3>
                <p className="mt-2 text-sm text-club-earth">{announcement.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 py-14">
        <div className="mb-6 flex items-center justify-between border-b border-club-earth-light pb-3">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/article-icon.svg" alt="" aria-hidden="true" className="h-7 w-auto brightness-0 opacity-80" />
            <h2 className="text-2xl">Latest Articles</h2>
          </div>
          <Link
            href="/articles"
            className="font-display text-sm uppercase tracking-wider text-club-orange-dark hover:text-club-orange"
          >
            View all ↗
          </Link>
        </div>
        {recentArticles.length === 0 ? (
          <p className="text-club-earth">No articles yet.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-3">
            {recentArticles.map((article) => (
              <li
                key={article.id}
                className="club-card club-card-hover border-l-4 border-l-club-orange"
              >
                <h3 className="font-display uppercase tracking-wide">{article.title}</h3>
                <p className="mt-2 text-sm text-club-earth">{article.excerpt}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 pb-20">
        <div className="mb-6 flex items-center justify-between border-b border-club-earth-light pb-3">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/gallery-icon.svg" alt="" aria-hidden="true" className="h-7 w-auto" />
            <h2 className="text-2xl">From the Gallery</h2>
          </div>
          <Link
            href="/gallery"
            className="font-display text-sm uppercase tracking-wider text-club-orange-dark hover:text-club-orange"
          >
            View gallery ↗
          </Link>
        </div>
        {recentGalleryItems.length === 0 ? (
          <p className="text-club-earth">No gallery items yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {recentGalleryItems.map((item) => (
              <Image
                key={item.id}
                src={item.imageUrl}
                alt={item.altText}
                width={200}
                height={200}
                className="h-32 w-full border border-club-earth-light object-cover sm:h-40"
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
