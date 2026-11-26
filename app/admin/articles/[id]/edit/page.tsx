import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import ArticleForm from "@/app/admin/articles/ArticleForm";

interface EditArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({ params }: EditArticlePageProps) {
  const { id } = await params;
  const [article, categories] = await Promise.all([
    prisma.article.findUnique({
      where: { id },
    }),
    prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  if (!article) notFound();

  return <ArticleForm categories={categories} article={article} />;
}
