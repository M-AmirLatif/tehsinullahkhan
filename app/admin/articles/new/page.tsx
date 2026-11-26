import prisma from "@/lib/prisma";
import ArticleForm from "@/app/admin/articles/ArticleForm";

export default async function NewArticlePage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return <ArticleForm categories={categories} />;
}
