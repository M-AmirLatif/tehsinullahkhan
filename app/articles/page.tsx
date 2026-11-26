import Link from "next/link";
import prisma from "@/lib/prisma";
import ArticleCard from "@/components/ArticleCard";
import { Search, Filter, BookOpen } from "lucide-react";
import { normalizeUrduText } from "@/lib/urdu";

export const metadata = {
  title: "سائنسی تحریریں اور مضامین | تحسین اللہ خان",
  description: "اردو زبان میں فلکیات، اسٹروفزکس، خلائی دریافتوں اور سائنسی تحقیق کا جامع آرکائیو۔",
};

interface ArticlesPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
  }>;
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const { q, category, sort } = await searchParams;

  const categories = await prisma.category.findMany({
    include: { _count: { select: { articles: { where: { status: "published" } } } } },
    orderBy: { sortOrder: "asc" },
  });

  const selectedCategory = category ? categories.find((c) => c.slug === category) : null;

  // Build Prisma query
  const whereClause: any = {
    status: "published",
  };

  if (selectedCategory) {
    whereClause.categoryId = selectedCategory.id;
  }

  // Fetch all published articles matching category
  const allArticles = await prisma.article.findMany({
    where: whereClause,
    include: { category: true },
    orderBy: sort === "oldest" ? { publishedAt: "asc" } : { publishedAt: "desc" },
  });

  // Client-safe normalized search filter
  let filteredArticles = allArticles;
  if (q && q.trim()) {
    const normalizedQuery = normalizeUrduText(q);
    filteredArticles = allArticles.filter((art) => {
      const normalizedTitle = normalizeUrduText(art.title);
      const normalizedContent = art.contentSearch || normalizeUrduText(art.contentHtml);
      return normalizedTitle.includes(normalizedQuery) || normalizedContent.includes(normalizedQuery);
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Page Header */}
      <div className="text-start space-y-4 max-w-3xl border-b border-white/10 pb-8">
        <span className="text-sm sm:text-base font-bold text-gold ui-font tracking-wide block mb-2">سائنسی ذخیرہ</span>
        <h1 className="text-4xl sm:text-6xl font-bold text-white urdu-title py-2">سائنسی تحریریں اور مضامین</h1>
        <p className="text-slate-200 text-xl leading-[2.5]">
          فلکیات، کائنات، خلائی مشنز اور جدید سائنسی تحقیق پر تحسین اللہ خان کے مستند اردو مضامین۔
        </p>
      </div>

      {/* Search Bar & Filter Controls */}
      <div className="bg-midnight/80 border border-white/10 rounded-2xl p-6 space-y-6">
        <form method="GET" action="/articles" className="relative">
          <input
            type="text"
            name="q"
            defaultValue={q || ""}
            placeholder="مضمون، عنوان یا سائنسی اصطلاح سے تلاش کریں..."
            className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-5 py-3.5 text-white text-base placeholder-slate-400 outline-none transition-colors"
            dir="rtl"
          />
          {category && <input type="hidden" name="category" value={category} />}
          <button
            type="submit"
            className="absolute left-2.5 top-2.5 px-6 py-2 rounded-lg bg-gold text-space-navy font-bold text-sm ui-font hover:bg-gold-light transition-colors"
          >
            تلاش
          </button>
        </form>

        {/* Category Filter Chips */}
        <div>
          <div className="text-xs text-slate-400 ui-font mb-3 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-sky" />
            <span>موضوع کے لحاظ سے فلٹر کریں:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/articles"
              className={`px-4 py-1.5 rounded-full text-sm ui-font transition-colors ${
                !category
                  ? "bg-gold text-space-navy font-bold"
                  : "bg-white/5 border border-white/10 text-slate-300 hover:border-gold hover:text-white"
              }`}
            >
              تمام ({allArticles.length})
            </Link>

            {categories.map((cat) => {
              const active = category === cat.slug;
              return (
                <Link
                  key={cat.id}
                  href={`/articles?category=${cat.slug}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
                  className={`px-4 py-1.5 rounded-full text-sm ui-font transition-colors ${
                    active
                      ? "bg-gold text-space-navy font-bold"
                      : "bg-white/5 border border-white/10 text-slate-300 hover:border-gold hover:text-white"
                  }`}
                >
                  {cat.nameUr} ({cat._count.articles})
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm text-slate-400 ui-font">
        <div>
          {filteredArticles.length} {filteredArticles.length === 1 ? "مضمون دستیاب ہے" : "مضامین دستیاب ہیں"}
          {q && <span className="ms-2 text-gold">برائے «{q}»</span>}
        </div>
      </div>

      {/* Articles Grid or Empty State */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-midnight/40 border border-white/10 rounded-3xl space-y-4">
          <BookOpen className="w-12 h-12 text-slate-500 mx-auto" />
          <h2 className="text-2xl font-bold text-white">کوئی مضمون نہیں ملا</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            آپ کے درج کردہ الفاظ سے مطابقت رکھنے والی کوئی تحریر موجود نہیں ہے۔ براہ کرم دیگر الفاظ آزمائیں یا فلٹر ختم کریں۔
          </p>
          <Link
            href="/articles"
            className="inline-block px-6 py-2.5 rounded-xl bg-gold text-space-navy font-bold text-sm ui-font"
          >
            تمام مضامین دیکھیں
          </Link>
        </div>
      )}
    </div>
  );
}
