import prisma from "@/lib/prisma";
import { Sparkles, Calendar, CheckCircle2, Clock } from "lucide-react";

export const metadata = {
  title: "سائنسی و تعلیمی سفر | تحسین اللہ خان",
  description: "تحسین اللہ خان کے تعلیمی مدارج، سائنسی سنگ میل اور تدریسی سرگرمیوں کا ٹائم لائن۔",
};

export default async function JourneyPage() {
  const milestones = await prisma.timelineItem.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-start space-y-4 max-w-3xl border-b border-white/10 pb-8">
        <span className="text-sm sm:text-base font-bold text-sky ui-font tracking-wide block mb-2">تعلیمی و سائنسی ٹائم لائن</span>
        <h1 className="text-4xl sm:text-6xl font-bold text-white urdu-title py-2">سائنسی و فکری سفر کے سنگ میل</h1>
        <p className="text-slate-200 text-xl leading-[2.5]">
          تعلیمی سرگرمیوں کا آغاز، فلکیات سے وابستگی اور سائنسی شعور بیدار کرنے کی مسلسل جدوجہد۔
        </p>
      </div>

      {/* Vertical RTL Timeline */}
      <div className="relative border-s-2 border-gold/40 ms-4 sm:ms-8 space-y-12">
        {milestones.map((item, index) => (
          <div key={item.id} className="relative ps-6 sm:ps-10 group">
            {/* Timeline Dot */}
            <div
              className={`absolute -start-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${
                item.isCurrent
                  ? "bg-gold border-white animate-pulse shadow-lg shadow-gold/50"
                  : "bg-midnight border-gold group-hover:bg-gold transition-colors"
              }`}
            />

            <div className="bg-midnight/70 border border-white/10 hover:border-gold/40 rounded-3xl p-6 sm:p-8 space-y-4 transition-all hover:-translate-y-0.5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white urdu-title py-1">{item.title}</h2>
                  {item.confirmed ? (
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 ui-font flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>مصدقہ اندراج</span>
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-amber-500/15 border border-amber-500/30 text-amber-300 ui-font flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>تصدیق طلب</span>
                    </span>
                  )}
                </div>

                {item.dateFrom && (
                  <span className="text-sm text-sky font-semibold ui-font flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {item.dateFrom} {item.dateTo ? `– ${item.dateTo}` : ""}
                    </span>
                  </span>
                )}
              </div>

              <p className="text-slate-200 text-lg sm:text-xl leading-[2.6] font-nastaliq py-1">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
