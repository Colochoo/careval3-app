// The admin dashboard landing page — four cards linking to each content area,
// with a count of how many items each one has.
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  // Count how many rows exist in each table (for the numbers on the cards).
  const [galleryCount, announcementCount, articleCount] = await Promise.all([
    prisma.galleryImage.count(),
    prisma.announcement.count(),
    prisma.article.count(),
  ]);

  // Home is a single record, so it shows an action instead of a count.
  const cards = [
    { label: "Home Page", value: "Edit content", hint: "Hero, mission, membership & contact", href: "/admin/home", icon: "/images/home-icon.svg", isCount: false },
    { label: "Gallery Items", value: String(galleryCount), hint: "Manage photos", href: "/admin/gallery", icon: "/images/gallery-icon.svg", isCount: true },
    { label: "Announcements", value: String(announcementCount), hint: "Manage announcements", href: "/admin/announcements", icon: "/images/announcement-icon.svg", isCount: true },
    { label: "Articles", value: String(articleCount), hint: "Manage articles", href: "/admin/articles", icon: "/images/article-icon.svg", isCount: true },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="club-card club-card-hover flex items-center gap-5 border-l-4 border-l-club-orange"
          >
            {/* Icon badge. Icons are single-color art forced to charcoal to match the card. */}
            <span className="flex h-16 w-16 shrink-0 items-center justify-center bg-club-earth-light/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={card.icon} alt="" aria-hidden="true" className="h-8 w-auto brightness-0 opacity-80" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-xs uppercase tracking-wider text-club-earth">
                {card.label}
              </span>
              <span
                className={`block font-display leading-none text-club-charcoal ${
                  card.isCount ? "mt-1 text-4xl tabular-nums" : "mt-1.5 text-2xl"
                }`}
              >
                {card.value}
              </span>
              <span className="mt-2 block text-xs text-club-earth">{card.hint}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
