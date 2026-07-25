// Form for adding OR editing an article (create when no `article` is passed,
// edit when one is). Same both-jobs pattern as the gallery form.
"use client";

import { useState } from "react";
import type { Article } from "@prisma/client";
import { createArticle, updateArticle } from "@/actions/article-actions";
import { inputClassName, primaryButtonClassName } from "@/components/forms/styles";

export function ArticleForm({ article }: { article?: Article }) {
  const [error, setError] = useState<string | null>(null);

  async function handleAction(formData: FormData) {
    setError(null);
    const result = article
      ? await updateArticle(article.id, formData)
      : await createArticle(formData);
    if (result && !result.success) {
      setError(result.error ?? "Something went wrong.");
    }
  }

  const publishedAtValue = article?.publishedAt
    ? new Date(article.publishedAt).toISOString().slice(0, 10)
    : "";

  return (
    <form action={handleAction} className="flex flex-col gap-4">
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">Title</label>
        <input id="title" name="title" defaultValue={article?.title} required className={inputClassName} />
      </div>
      <div>
        <label htmlFor="excerpt" className="mb-1 block text-sm font-medium">Excerpt</label>
        <textarea id="excerpt" name="excerpt" defaultValue={article?.excerpt} required rows={3} className={inputClassName} />
      </div>
      <div>
        <label htmlFor="content" className="mb-1 block text-sm font-medium">Full Article Content</label>
        <textarea id="content" name="content" defaultValue={article?.content} required rows={10} className={inputClassName} />
      </div>
      <div>
        <label htmlFor="publishedAt" className="mb-1 block text-sm font-medium">Publication Date (optional)</label>
        <input id="publishedAt" name="publishedAt" type="date" defaultValue={publishedAtValue} className={inputClassName} />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="published" defaultChecked={article?.published ?? true} />
        Published
      </label>
      {error && (
        <p role="alert" className="text-sm text-club-orange-dark">
          {error}
        </p>
      )}
      <button type="submit" className={`self-start ${primaryButtonClassName}`}>
        {article ? "Save Changes" : "Create Article"}
      </button>
    </form>
  );
}
