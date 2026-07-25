// Shows the list of articles and lets you click one to expand its full text.
// Client component because it tracks which article is currently open.
// (This is how we show full articles without needing a separate page for each
// one.) Articles are plain text only — no images.
"use client";

import { useState } from "react";
import type { Article } from "@prisma/client";

export function ArticleBrowser({ articles }: { articles: Article[] }) {
  // The id of the article that's currently expanded (null = all collapsed).
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-4">
      {articles.map((article) => {
        const isOpen = article.id === selectedId;
        return (
          <article key={article.id} className="club-card border-l-4 border-l-club-orange">
            <button
              type="button"
              onClick={() => setSelectedId(isOpen ? null : article.id)}
              aria-expanded={isOpen}
              aria-controls={`article-content-${article.id}`}
              className="w-full text-left"
            >
              <h2 className="text-xl">{article.title}</h2>
              {article.publishedAt && (
                <p className="mt-1 text-sm text-club-earth">
                  {new Date(article.publishedAt).toLocaleDateString()}
                </p>
              )}
              <p className="mt-3 text-club-earth">{article.excerpt}</p>
              <p className="mt-3 font-display text-sm uppercase tracking-wider text-club-orange-dark">
                {isOpen ? "Hide full article" : "Read full article"}
              </p>
            </button>
            {isOpen && (
              <div id={`article-content-${article.id}`} className="mt-4 border-t border-club-earth-light pt-4">
                <p className="whitespace-pre-wrap text-club-charcoal">{article.content}</p>
              </div>
            )}
          </article>
        );
      })}
      {articles.length === 0 && (
        <p className="text-club-earth">No articles yet — check back soon.</p>
      )}
    </div>
  );
}
