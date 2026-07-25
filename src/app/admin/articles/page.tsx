// Admin articles list with Edit/Delete and an "add new" link. Each row shows
// whether the article is Published or a Draft.
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteArticle } from "@/actions/article-actions";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { BackLink } from "@/components/admin/back-link";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const articles = await prisma.article.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl">Articles</h1>
        <div className="flex flex-wrap items-center gap-3">
          <BackLink href="/admin" label="Back to dashboard" />
          <Link href="/admin/articles/new" className="whitespace-nowrap bg-club-orange-dark px-4 py-2 font-display text-sm uppercase tracking-wider text-white hover:bg-club-orange">
            Add Article
          </Link>
        </div>
      </div>
      {articles.length === 0 ? (
        <p className="text-club-earth">No articles yet. Add your first one above.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {articles.map((article) => (
            <li key={article.id} className="flex flex-col gap-3 border border-club-earth-light border-l-4 border-l-club-orange bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{article.title}</p>
                <p className="text-sm text-club-earth">
                  {article.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex gap-3">
                <Link href={`/admin/articles/${article.id}/edit`} className="text-sm text-club-orange-dark underline">
                  Edit
                </Link>
                <ConfirmDeleteButton
                  id={article.id}
                  confirmLabel={`Delete "${article.title}"? This cannot be undone.`}
                  deleteAction={deleteArticle}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
