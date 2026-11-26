import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import prisma from "@/lib/prisma";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import ShareButtons from "@/components/ShareButtons";
import { Calendar, Clock, ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";
import { formatUrduDate, wrapMixedTechnicalTerms } from "@/lib/urdu";

interface ArticleDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const articles = await prisma.article.findMany({
    where: { status: "published" },
    select: { slug: true },
  });
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
  });

  if (!article) return { title: "مضمون دستیاب نہیں" };

  return {
    title: `${article.title} | تحسین اللہ خان`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.coverImage || "/postsimages/0123.jpg"],
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { category: true, tags: { include: { tag: true } } },
  });

  if (!article || article.status !== "published") {
    notFound();
  }

  // Prev & Next navigation
  const [prevArticle, nextArticle, relatedArticles] = await Promise.all([
    prisma.article.findFirst({
      where: { status: "published", publishedAt: { lt: article.publishedAt } },
      orderBy: { publishedAt: "desc" },
      select: { slug: true, title: true },
    }),
    prisma.article.findFirst({
      where: { status: "published", publishedAt: { gt: article.publishedAt } },
      orderBy: { publishedAt: "asc" },
      select: { slug: true, title: true },
    }),
    prisma.article.findMany({
      where: {
        status: "published",
        id: { not: article.id },
        categoryId: article.categoryId,
      },
      take: 3,
    }),
  ]);

  const articleUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/articles/${article.slug}`;

  // Process body with <bdi> technical terms wrapper
  const formattedHtml = wrapMixedTechnicalTerms(article.contentHtml);

  // Article JSON-LD Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage ? `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}${article.coverImage}` : undefined,
    datePublished: article.publishedAt.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: "تحسین اللہ خان",
      url: "https://www.facebook.com/tehsin.ullah.khan.970988",
    },
    publisher: {
      "@type": "Person",
      name: "تحسین اللہ خان",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <ReadingProgressBar />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-400 ui-font" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gold transition-colors">
            ہوم
          </Link>
          <span>›</span>
          <Link href="/articles" className="hover:text-gold transition-colors">
            تحریریں
          </Link>
          {article.category && (
            <>
              <span>›</span>
              <Link href={`/articles?category=${article.category.slug}`} className="hover:text-gold transition-colors">
                {article.category.nameUr}
              </Link>
            </>
          )}
          <span>›</span>
          <span className="text-slate-300 truncate max-w-xs">{article.title}</span>
        </nav>

        {/* Header Block */}
        <header className="space-y-6 text-start">
          <div className="flex items-center gap-3">
            {article.category && (
              <span className="px-3.5 py-1.5 rounded-full text-sm font-semibold bg-sky/20 text-sky border border-sky/30 ui-font">
                {article.category.nameUr}
              </span>
            )}
            {article.needsReview && (
              <span className="px-3.5 py-1.5 rounded-full text-sm font-medium bg-amber-500/20 text-amber-300 border border-amber-500/40 ui-font flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" />
                <span>تصدیق طلب</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white urdu-title py-3 my-2">
            {article.title}
          </h1>

          {/* Meta Details */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300 ui-font border-y border-white/10 py-3.5">
            <span className="text-slate-100">
              تحریر: <strong className="text-gold font-bold">تحسین اللہ خان</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-sky" />
              {formatUrduDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold" />
              تخمینہ مطالعہ: {article.readingTimeMinutes} منٹ
            </span>
          </div>
        </header>

        {/* Hero Image */}
        {article.coverImage && (
          <figure className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-midnight">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </figure>
        )}

        {/* Article Body (Soft Light Background for optimal Nastaliq reading legibility) */}
        <div className="bg-soft-gray text-near-navy rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl space-y-6">
          <div
            className="prose prose-xl max-w-none font-nastaliq leading-[2.6] text-xl sm:text-2xl text-[#0E1B2E]"
            dangerouslySetInnerHTML={{ __html: formattedHtml }}
          />

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="pt-6 border-t border-slate-300 flex flex-wrap gap-2.5 ui-font">
              <span className="text-sm font-semibold text-slate-600 self-center">ٹیگز:</span>
              {article.tags.map((t) => (
                <span
                  key={t.tagId}
                  className="px-3 py-1 rounded-lg text-sm bg-white border border-slate-300 text-space-navy font-medium"
                >
                  #{t.tag.name}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Share Buttons */}
        <ShareButtons title={article.title} url={articleUrl} />

        {/* Author Bio Box */}
        <div className="bg-midnight/70 border border-gold/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 text-start">
          <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-gold flex-shrink-0">
            <Image
              src="/images/014.jpg"
              alt="تحسین اللہ خان"
              fill
              className="object-cover"
              sizes="96px"
            />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">تحسین اللہ خان (سائنسی مصنف)</h3>
            <p className="text-sm text-slate-300 leading-relaxed font-nastaliq">
              بنوں، پاکستان سے تعلق رکھنے والے سائنس کمیونیکیٹر اور فلکیاتی مصنف۔ ان کا مشن اردو میں کائنات، اسٹروفزکس اور سائنسی دریافتوں کو عام فہم اور دلکش انداز میں پھیلانا ہے۔
            </p>
          </div>
        </div>

        {/* Previous / Next Article Navigation (Mirrored for RTL) */}
        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10 ui-font">
          {prevArticle ? (
            <Link
              href={`/articles/${prevArticle.slug}`}
              className="p-5 rounded-2xl bg-midnight/50 border border-white/10 hover:border-gold group transition-all text-start"
            >
              <div className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                <ChevronRight className="w-4 h-4 text-gold" />
                <span>پچھلی تحریر</span>
              </div>
              <div className="font-bold text-white group-hover:text-gold text-sm line-clamp-1">
                {prevArticle.title}
              </div>
            </Link>
          ) : <div />}

          {nextArticle ? (
            <Link
              href={`/articles/${nextArticle.slug}`}
              className="p-5 rounded-2xl bg-midnight/50 border border-white/10 hover:border-gold group transition-all text-end"
            >
              <div className="text-xs text-slate-400 flex items-center justify-end gap-1 mb-1">
                <span>اگلی تحریر</span>
                <ChevronLeft className="w-4 h-4 text-gold" />
              </div>
              <div className="font-bold text-white group-hover:text-gold text-sm line-clamp-1">
                {nextArticle.title}
              </div>
            </Link>
          ) : <div />}
        </nav>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="space-y-6 pt-10">
            <h3 className="text-2xl font-bold text-white">متعلقہ تحریریں</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/articles/${rel.slug}`}
                  className="p-4 rounded-2xl bg-midnight border border-white/10 hover:border-gold group transition-all space-y-2 block"
                >
                  <div className="relative h-32 rounded-xl overflow-hidden bg-space-navy">
                    <Image
                      src={rel.coverImage || "/postsimages/0123.jpg"}
                      alt={rel.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-gold line-clamp-2">
                    {rel.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
