// "Add a new article" page — shows an empty ArticleForm.
import { ArticleForm } from "../article-form";
import { BackLink } from "@/components/admin/back-link";

export default function NewArticlePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Add Article</h1>
        <BackLink href="/admin/articles" label="Back to articles" />
      </div>
      <ArticleForm />
    </div>
  );
}
