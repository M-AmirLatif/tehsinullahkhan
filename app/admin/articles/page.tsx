import Link from "next/link";
import prisma from "@/lib/prisma";
import { PlusCircle, Search, Edit, Trash2, AlertCircle, CheckCircle2 } from "lucide-react";
import { formatUrduDate } from "@/lib/urdu";
import DeleteArticleButton from "./DeleteArticleButton";

export default async function AdminArticlesListPage() {
  const articles = await prisma.article.findMany({
    include: { category: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">سائنسی تحریریں (CMS)</h1>
          <p className="text-sm text-slate-400 mt-1 ui-font">
            مضامین کی تدوین، اشاعت اور جائزہ لیں۔
          </p>
        </div>

        <Link
          href="/admin/articles/new"
          className="px-5 py-2.5 rounded-xl bg-gold text-space-navy font-bold text-sm ui-font hover:bg-gold-light transition-colors self-start sm:self-auto flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          <span>نیا مضمون لکھیں</span>
        </Link>
      </div>

      {/* Table */}
      <div className="bg-midnight/80 border border-white/10 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm ui-font">
            <thead className="bg-space-navy/90 border-b border-white/10 text-slate-300">
              <tr>
                <th className="p-4 text-start">عنوان تحریر</th>
                <th className="p-4 text-start">موضوع / کیٹیگری</th>
                <th className="p-4 text-start">حالت</th>
                <th className="p-4 text-start">تاریخ اشاعت</th>
                <th className="p-4 text-start">تصدیق کی کیفیت</th>
                <th className="p-4 text-center">اقدامات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              {articles.map((art) => (
                <tr key={art.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 max-w-xs font-nastaliq">
                    <Link
                      href={`/admin/articles/${art.id}/edit`}
                      className="font-bold text-white hover:text-gold block truncate"
                    >
                      {art.title}
                    </Link>
                    <span className="text-xs text-slate-400 font-sans block truncate" dir="ltr">
                      /articles/{art.slug}
                    </span>
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full bg-sky/15 text-sky text-xs font-semibold">
                      {art.category?.nameUr || "غیر معین"}
                    </span>
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        art.status === "published"
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          : "bg-slate-700 text-slate-300"
                      }`}
                    >
                      {art.status === "published" ? "شائع شدہ" : "ڈرافٹ"}
                    </span>
                  </td>

                  <td className="p-4 whitespace-nowrap text-xs text-slate-300">
                    {formatUrduDate(art.publishedAt)}
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    {art.needsReview ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>تصدیق طلب</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>مصدقہ</span>
                      </span>
                    )}
                  </td>

                  <td className="p-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/admin/articles/${art.id}/edit`}
                        className="p-2 rounded-lg bg-white/10 hover:bg-gold hover:text-space-navy transition-colors"
                        title="ترمیم کریں"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <DeleteArticleButton id={art.id} title={art.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
