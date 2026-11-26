"use server";

import prisma from "@/lib/prisma";
import { verifyAdminAuth } from "@/lib/auth";
import { normalizeUrduText, calculateReadingTime, generateAsciiSlug } from "@/lib/urdu";
import { revalidatePath } from "next/cache";

export async function saveArticleAction(data: {
  id?: string;
  title: string;
  slug?: string;
  excerpt?: string;
  contentHtml: string;
  categoryId?: string;
  coverImage?: string;
  featured?: boolean;
  status?: string;
  needsReview?: boolean;
  reviewNotes?: string;
  publishedAt?: string;
}) {
  const session = await verifyAdminAuth();
  if (!session) throw new Error("غیر مجاز رسائی");

  const cleanContent = data.contentHtml;
  const excerpt = data.excerpt?.trim() || cleanContent.replace(/<[^>]*>/g, "").slice(0, 160).trim() + "...";
  const readingTime = calculateReadingTime(cleanContent);
  const contentSearch = normalizeUrduText(`${data.title} ${cleanContent}`);
  const slug = data.slug?.trim() || generateAsciiSlug(data.title, data.id);

  const articleData = {
    title: data.title.trim(),
    slug,
    excerpt,
    contentHtml: cleanContent,
    contentSearch,
    categoryId: data.categoryId || null,
    coverImage: data.coverImage || null,
    featured: Boolean(data.featured),
    status: data.status || "published",
    needsReview: Boolean(data.needsReview),
    reviewNotes: data.reviewNotes || null,
    readingTimeMinutes: readingTime,
    publishedAt: data.publishedAt ? new Date(data.publishedAt) : new Date(),
    authorId: session.userId,
    seoTitle: data.title,
    seoDescription: excerpt,
  };

  if (data.id) {
    const updated = await prisma.article.update({
      where: { id: data.id },
      data: articleData,
    });
    revalidatePath("/");
    revalidatePath("/articles");
    revalidatePath(`/articles/${updated.slug}`);
    revalidatePath("/admin/articles");
    return { success: true, article: updated };
  } else {
    const created = await prisma.article.create({
      data: articleData,
    });
    revalidatePath("/");
    revalidatePath("/articles");
    revalidatePath(`/articles/${created.slug}`);
    revalidatePath("/admin/articles");
    return { success: true, article: created };
  }
}

export async function deleteArticleAction(id: string) {
  const session = await verifyAdminAuth();
  if (!session) throw new Error("غیر مجاز رسائی");

  await prisma.article.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/articles");
  revalidatePath("/admin/articles");
  return { success: true };
}

export async function toggleReviewFlagAction(id: string, needsReview: boolean) {
  const session = await verifyAdminAuth();
  if (!session) throw new Error("غیر مجاز رسائی");

  await prisma.article.update({
    where: { id },
    data: { needsReview },
  });
  revalidatePath("/admin/articles");
  revalidatePath("/admin");
  return { success: true };
}
