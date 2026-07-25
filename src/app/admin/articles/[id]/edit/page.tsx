// "Edit article" page — looks up the article by its id from the URL and
// pre-fills the form; 404s if it doesn't exist.
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArticleForm } from "../../article-form";
import { BackLink } from "@/components/admin/back-link";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Edit Article</h1>
        <BackLink href="/admin/articles" label="Back to articles" />
      </div>
      <ArticleForm article={article} />
    </div>
  );
}
