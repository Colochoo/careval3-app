// Public Articles page. It fetches the published articles here on the server,
// then hands them to ArticleBrowser (a client component) which lets visitors
// expand each one in place.
import { prisma } from "@/lib/prisma";
import { ArticleBrowser } from "./article-browser";

export const dynamic = "force-dynamic";

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <main id="main-content">
      <div className="border-b border-club-earth-light bg-white px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <span className="kicker">From the Trail</span>
          <h1 className="mt-4 text-4xl sm:text-5xl">Articles</h1>
          <p className="mt-3 text-club-earth">Ride recaps and event summaries from the society.</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-6 py-10">
        <ArticleBrowser articles={articles} />
      </div>
    </main>
  );
}
