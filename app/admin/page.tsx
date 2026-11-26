import Link from "next/link";
import prisma from "@/lib/prisma";
import {
  FileText,
  AlertCircle,
  Mail,
  BookOpen,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { formatUrduDate } from "@/lib/urdu";

export default async function AdminDashboardPage() {
  const [
    totalArticles,
    reviewArticles,
    totalMessages,
    unreadMessages,
    book,
    recentArticles,
    recentMessages,
  ] = await Promise.all([
    prisma.article.count(),
    prisma.article.findMany({
      where: { needsReview: true },
      include: { category: true },
    }),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.book.findFirst(),
    prisma.article.findMany({
      take: 5,
      orderBy: { publishedAt: "desc" },
      include: { category: true },
    }),
    prisma.contactMessage.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">ایڈمن ڈیش بورڈ</h1>
          <p className="text-sm text-slate-400 mt-1 ui-font">
            سائنسی تحریروں، پیغامات اور مواد کی انتظامی نگرانی۔
          </p>
        </div>

        <Link
          href="/admin/articles/new"
          className="px-5 py-2.5 rounded-xl bg-gold text-space-navy font-bold text-sm ui-font hover:bg-gold-light transition-colors self-start sm:self-auto"
        >
          نیا مضمون تحریر کریں +
        </Link>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ui-font">
        <div className="bg-midnight/80 border border-white/10 rounded-2xl p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>کل سائنسی تحریریں</span>
            <FileText className="w-4 h-4 text-sky" />
          </div>
          <div className="text-3xl font-bold text-white">{totalArticles}</div>
          <div className="text-xs text-emerald-400">تمام فعال و شائع شدہ</div>
        </div>

        <div className="bg-midnight/80 border border-amber-500/30 rounded-2xl p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>تصدیق طلب تحریریں</span>
            <AlertCircle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-bold text-amber-300">{reviewArticles.length}</div>
          <div className="text-xs text-amber-400/80">مالک کی تصدیق درکار ہے</div>
        </div>

        <div className="bg-midnight/80 border border-white/10 rounded-2xl p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>کل موصولہ پیغامات</span>
            <Mail className="w-4 h-4 text-gold" />
          </div>
          <div className="text-3xl font-bold text-white">{totalMessages}</div>
          <div className="text-xs text-sky">{unreadMessages} نئے غیر پڑھے ہوئے</div>
        </div>

        <div className="bg-midnight/80 border border-white/10 rounded-2xl p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>کتاب: {book?.title}</span>
            <BookOpen className="w-4 h-4 text-gold" />
          </div>
          <div className="text-xl font-bold text-gold">{book?.price || "950 روپے"}</div>
          <div className="text-xs text-slate-400">حالت: {book?.published ? "شائع شدہ" : "غیر فعال"}</div>
        </div>
      </div>

      {/* Pre-launch Attention: Articles Needing Review */}
      {reviewArticles.length > 0 && (
        <section className="bg-midnight/90 border border-amber-500/40 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                پری لانچ تصدیق طلب تحریریں ({reviewArticles.length})
              </h2>
              <p className="text-xs text-amber-200/80 ui-font">
                مندرجہ ذیل تحریروں میں تاریخ یا سائنسی کوائف کی تصدیق کی جانی چاہیے:
              </p>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {reviewArticles.map((art) => (
              <div key={art.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded bg-sky/20 text-sky ui-font">
                      {art.category?.nameUr}
                    </span>
                    <strong className="text-white text-base">{art.title}</strong>
                  </div>
                  <p className="text-xs text-amber-300/90 ui-font">
                    نوٹ: {art.reviewNotes || "مالک سے تواریخ اور تفصیلات کی تصدیق درکار ہے۔"}
                  </p>
                </div>

                <div className="flex items-center gap-3 ui-font">
                  <Link
                    href={`/admin/articles/${art.id}/edit`}
                    className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-gold hover:text-space-navy text-xs font-bold transition-colors"
                  >
                    ترمیم کریں
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Two-column: Recent Articles & Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Articles */}
        <div className="bg-midnight/70 border border-white/10 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-white">حالیہ تحریریں</h3>
            <Link href="/admin/articles" className="text-xs text-sky hover:text-gold ui-font">
              تمام دیکھیں
            </Link>
          </div>

          <div className="space-y-3">
            {recentArticles.map((art) => (
              <div
                key={art.id}
                className="p-3.5 rounded-xl bg-space-navy/60 border border-white/5 flex items-center justify-between gap-3"
              >
                <div className="truncate">
                  <div className="text-sm font-bold text-white truncate">{art.title}</div>
                  <div className="text-xs text-slate-400 ui-font mt-0.5">
                    {formatUrduDate(art.publishedAt)} · {art.category?.nameUr}
                  </div>
                </div>
                <Link
                  href={`/admin/articles/${art.id}/edit`}
                  className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-xs text-slate-200 ui-font flex-shrink-0"
                >
                  ترمیم
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-midnight/70 border border-white/10 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-lg font-bold text-white">حالیہ پیغامات و استفسار</h3>
            <Link href="/admin/messages" className="text-xs text-sky hover:text-gold ui-font">
              ان باکس کھولیں
            </Link>
          </div>

          <div className="space-y-3">
            {recentMessages.length > 0 ? (
              recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-3.5 rounded-xl bg-space-navy/60 border border-white/5 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs ui-font">
                    <span className="font-bold text-gold">{msg.name}</span>
                    <span className="text-slate-400">{formatUrduDate(msg.createdAt)}</span>
                  </div>
                  <div className="text-xs text-sky font-medium truncate">{msg.subject}</div>
                  <p className="text-xs text-slate-300 line-clamp-1">{msg.message}</p>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-slate-400 ui-font">
                ابھی تک کوئی نیا پیغام موصول نہیں ہوا ہے۔
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
