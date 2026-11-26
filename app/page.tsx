import Link from "next/link";
import Image from "next/image";
import prisma from "@/lib/prisma";
import ArticleCard from "@/components/ArticleCard";
import { ArrowLeft, BookOpen, Compass, Sparkles, Orbit, Globe, Telescope, Atom, Rocket } from "lucide-react";

export const revalidate = 60; // ISR revalidation

export default async function HomePage() {
  const [featuredArticles, latestArticles, categories, book, settings, galleryItems] = await Promise.all([
    prisma.article.findMany({
      where: { status: "published", featured: true },
      include: { category: true },
      take: 3,
      orderBy: { publishedAt: "desc" },
    }),
    prisma.article.findMany({
      where: { status: "published" },
      include: { category: true },
      take: 6,
      orderBy: { publishedAt: "desc" },
    }),
    prisma.category.findMany({
      include: { _count: { select: { articles: { where: { status: "published" } } } } },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.book.findFirst({ where: { published: true } }),
    prisma.siteSettings.findUnique({ where: { id: "default" } }),
    prisma.galleryItem.findMany({
      where: { visible: true },
      include: { mediaAsset: true },
      take: 8,
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  const categoryIcons: Record<string, any> = {
    astronomy: Telescope,
    "solar-system": Globe,
    "universe-and-galaxies": Sparkles,
    "space-missions": Rocket,
    physics: Atom,
    "scientific-discoveries": Orbit,
  };

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* 1. HERO SECTION (Dark Full Viewport) */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-12 pb-20">
        {/* Glow gradients */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-sky/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Right Side / RTL Start: Text and Headline */}
            <div className="lg:col-span-7 space-y-6 text-start">
              {/* Modest Credential Label */}
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-midnight/90 border border-gold/40 text-gold text-sm sm:text-base font-semibold ui-font shadow-inner">
                <Sparkles className="w-4 h-4 text-gold animate-pulse" />
                <span>ماہرِ فلکیات کا شوق · سائنس کمیونیکیٹر</span>
              </div>

              {/* Owner Name */}
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold text-white urdu-title py-4 my-2 block">
                تحسین اللہ خان
              </h1>

              {/* 2-line intro */}
              <p className="text-xl sm:text-2xl text-slate-200 leading-[2.5] max-w-2xl py-2 my-2">
                بنوں (پاکستان) سے تعلق رکھنے والے سائنسی مصنف، جو اردو زبان میں فلکیات، کہکشاؤں، خلائی مشنز اور کائنات کے اسرار کو عام فہم اور دلکش انداز میں تحریر کرتے ہیں۔
              </p>

              {/* Quotation in Gold-Bordered Block */}
              <div className="border-s-4 border-gold bg-midnight/80 p-6 rounded-e-2xl shadow-lg max-w-2xl my-4">
                <p className="text-lg sm:text-2xl text-slate-100 italic leading-[2.6] font-nastaliq">
                  «{settings?.featuredQuote || "سب سے افضل صدقہ یہ ہے کہ ایک مسلمان پہلے خود علم حاصل کرے پھر اپنے مسلمان بھائی کو سکھائے۔"}»
                </p>
                <div className="text-sm sm:text-base text-sky font-bold ui-font text-end mt-3">
                  — {settings?.quoteAttribution || "ابن ماجہ"}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 ui-font">
                <Link
                  href="/articles"
                  className="px-8 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-base shadow-lg shadow-gold/20 flex items-center gap-2 transition-all duration-200 hover:scale-105"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>تحریریں پڑھیں</span>
                </Link>

                <Link
                  href="/about"
                  className="px-8 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-gold font-bold text-base transition-all duration-200"
                >
                  <span>میرے بارے میں</span>
                </Link>
              </div>
            </div>

            {/* Left Side / RTL End: Best Portrait (images/004.jpg) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96">
                {/* Orbit Decorative Ring */}
                <div className="absolute -inset-4 rounded-full border border-gold/30 animate-[spin_40s_linear_infinite] pointer-events-none">
                  <div className="absolute top-0 right-1/2 w-3 h-3 bg-gold rounded-full shadow-lg shadow-gold" />
                </div>
                <div className="absolute -inset-8 rounded-full border border-sky/20 pointer-events-none" />

                {/* Portrait Container */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-gold shadow-2xl shadow-gold/15 bg-midnight">
                  <Image
                    src="/images/004.jpg"
                    alt="تحسین اللہ خان - پورٹریٹ"
                    fill
                    priority
                    className="object-cover object-top hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 288px, 384px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED ARTICLES (Light Section for Reading Contrast) */}
      <section className="bg-soft-gray text-near-navy py-20 rounded-3xl relative z-10 shadow-2xl mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-300 pb-6">
            <div>
              <span className="text-sm sm:text-base font-bold text-gold-dark ui-font uppercase tracking-wider block mb-3">
                سائنسی مطالعہ
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-near-navy urdu-title py-2">
                منتخب تحریریں
              </h2>
            </div>
            <Link
              href="/articles"
              className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-base font-bold text-space-navy hover:text-gold-dark ui-font transition-colors"
            >
              <span>تمام مضامین دیکھیں</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-8">
            {featuredArticles.length > 0 && (
              <ArticleCard article={featuredArticles[0]} featured />
            )}

            {featuredArticles.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredArticles.slice(1).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. SHORT BIOGRAPHY (Dark / Soft Cosmic) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-midnight/70 border border-white/10 rounded-3xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 relative h-80 rounded-2xl overflow-hidden border border-gold/40">
            <Image
              src="/images/002.jpg"
              alt="تحسین اللہ خان"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>

          <div className="md:col-span-8 space-y-5 text-start">
            <span className="px-3.5 py-1 rounded-full text-sm font-semibold bg-sky/20 text-sky border border-sky/30 ui-font inline-block mb-2">
              مختصر سوانح
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white urdu-title py-2">تحسین اللہ خان کا سائنسی مشن</h2>
            <p className="text-slate-200 text-lg sm:text-xl leading-[2.5]">
              تحسین اللہ خان کا مقصد اردو دان طبقے بالخصوص پسماندہ علاقوں کے طلبہ میں جدید سائنسی اور فلکیاتی فہم کو بیدار کرنا ہے۔ فلکیات اور اسٹروفزکس میں خصوصی دلچسپی کے ساتھ وہ پیچیدہ کائناتی قوانین کو انتہائی سادہ زبان اور مصدقہ حقائق کے ساتھ تحریر کرتے ہیں۔
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-gold hover:text-white font-bold ui-font transition-colors text-base sm:text-lg"
              >
                <span>مکمل سوانح اور تعلیمی سفر پڑھیں</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SCIENCE INTEREST CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-sm sm:text-base font-bold text-sky ui-font tracking-wide block mb-2">علمی موضوعات</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white urdu-title py-2">سائنسی و فلکیاتی دائرہ کار</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.slug] || Telescope;
            const hasArticles = cat._count.articles > 0;
            return (
              <Link
                key={cat.id}
                href={`/articles?category=${cat.slug}`}
                className={`p-6 rounded-2xl border transition-all duration-200 text-center flex flex-col items-center justify-between gap-3 group ${
                  hasArticles
                    ? "bg-midnight/80 border-white/10 hover:border-gold hover:-translate-y-1"
                    : "bg-midnight/30 border-white/5 opacity-60 hover:opacity-100"
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-space-navy flex items-center justify-center text-sky group-hover:text-gold transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-gold transition-colors">
                    {cat.nameUr}
                  </h3>
                  <span className="text-xs text-slate-400 ui-font mt-1 block">
                    {cat._count.articles} {cat._count.articles === 1 ? "مضمون" : "مضامین"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. LATEST WRITINGS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="text-sm sm:text-base font-bold text-gold ui-font block mb-2">تازہ ترین</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white urdu-title py-2">نئی سائنسی تحریریں</h2>
          </div>
          <Link
            href="/articles"
            className="text-base font-bold text-sky hover:text-gold ui-font flex items-center gap-1 transition-colors"
          >
            <span>تمام آرکائیو</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* 6. BOOK SECTION TEASER */}
      {book && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-midnight via-space-navy to-midnight border border-gold/40 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5 text-start">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-sm font-bold ui-font mb-2">
                  <BookOpen className="w-4 h-4" />
                  <span>مصنف کی تصنیف</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-bold text-white urdu-title py-2">{book.title}</h2>
                <h3 className="text-xl sm:text-2xl text-sky font-bold py-1">{book.subtitle}</h3>

                <p className="text-slate-200 text-lg leading-[2.5] line-clamp-3">
                  {book.description}
                </p>

                <div className="flex items-center gap-6 pt-3 ui-font">
                  {book.price && (
                    <div className="text-2xl font-bold text-gold">
                      قیمت: {book.price}
                    </div>
                  )}

                  <Link
                    href="/book"
                    className="px-8 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-base shadow-lg transition-colors"
                  >
                    کتاب کی تفصیلات و آرڈر
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-56 h-80 rounded-2xl overflow-hidden border-2 border-gold shadow-2xl shadow-gold/20 group hover:rotate-1 transition-transform">
                  <Image
                    src={book.coverImage || "/images/008.jpg"}
                    alt={book.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 224px, 224px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. GALLERY STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="text-sm sm:text-base font-bold text-sky ui-font block mb-2">تصویری جھلکیاں</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white urdu-title py-2">سائنسی و معلوماتی گیلری</h2>
          </div>
          <Link
            href="/gallery"
            className="text-base font-bold text-gold hover:text-white ui-font flex items-center gap-1 transition-colors"
          >
            <span>مکمل گیلری دیکھیں</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {galleryItems.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group relative h-48 rounded-2xl overflow-hidden border border-white/10 hover:border-gold transition-all duration-300"
            >
              <Image
                src={item.mediaAsset.url}
                alt={item.caption || item.mediaAsset.alt || "گیلری تصویر"}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-navy/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex items-end">
                <span className="text-xs text-slate-100 line-clamp-1">{item.caption}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. SOCIAL LINKS BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-midnight/50 border border-white/10 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-start">
          <div>
            <h3 className="text-2xl font-bold text-white">سوشل میڈیا پر جڑیے</h3>
            <p className="text-slate-400 text-sm mt-1">
              فلکیات اور سائنسی معلومات کے روزمرہ اپڈیٹس کے لیے فالو کیجیے۔
            </p>
          </div>
          <div className="flex items-center gap-4 ui-font">
            <a
              href={settings?.facebookUrl || "https://www.facebook.com/tehsin.ullah.khan.970988"}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors"
            >
              فیس بک پیج
            </a>
            <a
              href={settings?.tiktokUrl || "https://tiktok.com/@123tehsin"}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition-colors"
            >
              ٹک ٹاک پروفائل
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
