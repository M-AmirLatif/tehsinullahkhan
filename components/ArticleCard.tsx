import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, ArrowLeft } from "lucide-react";
import { formatUrduDate } from "@/lib/urdu";

interface ArticleCardProps {
  article: {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    coverImage?: string | null;
    publishedAt: Date | string;
    readingTimeMinutes: number;
    category?: {
      slug: string;
      nameUr: string;
    } | null;
  };
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const cover = article.coverImage || "/postsimages/0123.jpg";

  if (featured) {
    return (
      <article className="group bg-midnight rounded-3xl border border-gold/30 hover:border-gold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-gold/10 grid grid-cols-1 lg:grid-cols-12 gap-0">
        <div className="lg:col-span-7 relative h-72 lg:h-full min-h-[320px] overflow-hidden">
          <Image
            src={cover}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 1024px) 100vw, 60vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent lg:hidden" />
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {article.category && (
                <span className="px-3.5 py-1 rounded-full text-sm font-semibold bg-sky/20 text-sky border border-sky/30 ui-font">
                  {article.category.nameUr}
                </span>
              )}
              <span className="text-sm text-gold font-bold ui-font">نمایاں تحریر</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white group-hover:text-gold transition-colors urdu-title">
              <Link href={`/articles/${article.slug}`}>
                {article.title}
              </Link>
            </h2>

            <p className="text-slate-200 text-base sm:text-lg leading-[2.5] py-1 line-clamp-3">
              {article.excerpt}
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-sm text-slate-300 ui-font">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-sky" />
                {formatUrduDate(article.publishedAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gold" />
                {article.readingTimeMinutes} منٹ مطالعہ
              </span>
            </div>

            <Link
              href={`/articles/${article.slug}`}
              className="inline-flex items-center gap-1.5 text-gold hover:text-white font-bold transition-colors text-base"
            >
              <span>مکمل پڑھیں</span>
              <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-midnight rounded-2xl border border-white/10 hover:border-gold/60 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div>
        <div className="relative h-48 w-full overflow-hidden bg-space-navy">
          <Image
            src={cover}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {article.category && (
            <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-space-navy/80 backdrop-blur-md text-sky border border-sky/30 ui-font">
              {article.category.nameUr}
            </span>
          )}
        </div>

        <div className="p-6 space-y-3">
          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-gold transition-colors urdu-title">
            <Link href={`/articles/${article.slug}`}>
              {article.title}
            </Link>
          </h3>
          <p className="text-slate-200 text-base sm:text-lg leading-[2.5] py-1 line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-sm text-slate-300 ui-font">
        <span className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-sky" />
          {formatUrduDate(article.publishedAt)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-gold" />
          {article.readingTimeMinutes} منٹ
        </span>
      </div>
    </article>
  );
}
