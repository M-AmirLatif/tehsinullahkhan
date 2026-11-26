import prisma from "@/lib/prisma";
import { FolderTree } from "lucide-react";

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { articles: true } } },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white">موضوعات و کیٹیگریز</h1>
        <p className="text-sm text-slate-400 mt-1 ui-font">
          سائنسی مضامین کی زمرہ بندی اور موضوعاتی تقسیم۔
        </p>
      </div>

      <div className="bg-midnight/80 border border-white/10 rounded-3xl overflow-hidden shadow-xl">
        <table className="w-full text-start text-sm ui-font">
          <thead className="bg-space-navy/90 border-b border-white/10 text-slate-300">
            <tr>
              <th className="p-4 text-start">نمبر شمار</th>
              <th className="p-4 text-start">نامِ موضوع (اردو)</th>
              <th className="p-4 text-start">انگریزی سلگ (Slug)</th>
              <th className="p-4 text-start">مضامین کی تعداد</th>
              <th className="p-4 text-start">تفصیل</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-slate-200">
            {categories.map((c, index) => (
              <tr key={c.id} className="hover:bg-white/5 transition-colors">
                <td className="p-4 font-bold text-gold">{index + 1}</td>
                <td className="p-4 font-bold text-white font-nastaliq text-base">{c.nameUr}</td>
                <td className="p-4 font-sans text-sky" dir="ltr">{c.slug}</td>
                <td className="p-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs">
                    {c._count.articles} مضامین
                  </span>
                </td>
                <td className="p-4 text-slate-400 text-xs">{c.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
