// Public Announcements page — lists published announcements, newest first.
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AnnouncementsPage() {
  const announcements = await prisma.announcement.findMany({
    where: { published: true }, // hide drafts from the public
    orderBy: { createdAt: "desc" },
  });

  return (
    <main id="main-content">
      <div className="border-b border-club-earth-light bg-white px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <span className="kicker">Society News</span>
          <h1 className="mt-4 text-4xl sm:text-5xl">Announcements</h1>
          <p className="mt-3 text-club-earth">Society news and upcoming events.</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-6 py-10">
        {announcements.length === 0 ? (
          <p className="text-club-earth">No announcements right now — check back soon.</p>
        ) : (
          <ul className="flex flex-col gap-6">
            {announcements.map((announcement) => (
              <li key={announcement.id} className="club-card border-l-4 border-l-club-orange">
                <h2 className="text-xl">{announcement.title}</h2>
                {announcement.eventDate && (
                  <p className="mt-2 inline-block bg-club-charcoal px-2.5 py-1 font-display text-xs uppercase tracking-wider text-club-bg">
                    {new Date(announcement.eventDate).toLocaleString()}
                    {announcement.location ? ` — ${announcement.location}` : ""}
                  </p>
                )}
                <p className="mt-3 text-club-earth">{announcement.summary}</p>
                <p className="mt-3 whitespace-pre-wrap text-club-charcoal">{announcement.content}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
