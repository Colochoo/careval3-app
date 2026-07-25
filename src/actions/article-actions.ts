// Server Actions for articles: create, update, delete.
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { articleSchema } from "@/lib/validation";
import { parseOptionalDate } from "@/lib/utilities";

type ActionResult = { success: boolean; error?: string };

function readArticleForm(formData: FormData) {
  return {
    title: formData.get("title"),
    excerpt: formData.get("excerpt"),
    content: formData.get("content"),
    published: formData.get("published") === "on",
    publishedAt: parseOptionalDate(formData.get("publishedAt")),
  };
}

// CREATE a new article.
export async function createArticle(formData: FormData): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  const parsed = articleSchema.safeParse(readArticleForm(formData));
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  try {
    await prisma.article.create({ data: parsed.data });
  } catch {
    return { success: false, error: "Could not save the article. Please try again." };
  }

  revalidatePath("/articles");
  revalidatePath("/");
  revalidatePath("/admin/articles");
  redirect("/admin/articles");
}

// UPDATE an existing article.
export async function updateArticle(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  const parsed = articleSchema.safeParse(readArticleForm(formData));
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  try {
    await prisma.article.update({ where: { id }, data: parsed.data });
  } catch {
    return { success: false, error: "Could not save the article. Please try again." };
  }

  revalidatePath("/articles");
  revalidatePath("/");
  revalidatePath("/admin/articles");
  redirect("/admin/articles");
}

// DELETE an article.
export async function deleteArticle(id: string): Promise<ActionResult> {
  try {
    await requireAdmin();
  } catch {
    return { success: false, error: "You must be signed in as an administrator." };
  }

  await prisma.article.delete({ where: { id } });

  revalidatePath("/articles");
  revalidatePath("/");
  revalidatePath("/admin/articles");

  return { success: true };
}
