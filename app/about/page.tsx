import Image from "next/image";
import prisma from "@/lib/prisma";
import { Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

export const metadata = {
  title: "سوانح اور تعارف | تحسین اللہ خان",
  description: "تحسین اللہ خان کا تعلیمی سفر، فلکیات سے لگاؤ، اور سائنسی ابلاغ کا فلسفہ۔",
};

export default async function AboutPage() {
  const [pageContents, settings] = await Promise.all([
    prisma.pageContent.findMany(),
    prisma.siteSettings.findUnique({ where: { id: "default" } }),
  ]);

  const contentMap = new Map(pageContents.map((p) => [p.key, p]));

  const sections = [
    {
      id: "bio",
      title: "ذاتی تعارف",
      content: contentMap.get("about_bio")?.content || "تحسین اللہ خان بنوں، پاکستان سے تعلق رکھنے والے سائنس کمیونیکیٹر ہیں۔",
      isPlaceholder: contentMap.get("about_bio")?.isPlaceholder || false,
    },
    {
      id: "childhood",
      title: "بچپن اور آبائی علاقہ",
      content: contentMap.get("about_childhood")?.content || "آبائی علاقہ بنوں، خیبر پختونخوا، پاکستان ہے۔ بچپن اور ابتدائی پرورش کے تفصیلی کوائف [مواد تصدیق کے بعد شامل کیا جائے گا]۔",
      isPlaceholder: true,
    },
    {
      id: "education",
      title: "تعلیمی سفر",
      content: contentMap.get("about_education")?.content || "پروفائل پر درج شدہ تعلیمی ادارہ: Power Of Student UST-Bannu۔ (کسی غیر تصدیق شدہ ڈگری یا اعزاز کا دعویٰ نہیں کیا گیا؛ تفصیلی تعلیمی اسناد [مواد تصدیق کے بعد شامل کیا جائے گا])۔",
      isPlaceholder: false,
    },
    {
      id: "science",
      title: "سائنس اور فلکیات سے دلچسپی",
      content: contentMap.get("about_science_interest")?.content || "تحسین اللہ خان کا بنیادی میدان فلکیات اور اسٹروفزکس ہے جو 16 نومبر 2025 سے باضابطہ طور پر ان کی سائنسی شناخت ہے۔",
      isPlaceholder: false,
    },
    {
      id: "struggle",
      title: "جدوجہد اور کامیابیاں",
      content: contentMap.get("about_struggle")?.content || "سائنسی کتاب 'ستاروں کے اُس پار' کے مصنف۔ تفصیلی علمی اعزازات [مواد تصدیق کے بعد شامل کیا جائے گا]۔",
      isPlaceholder: true,
    },
    {
      id: "professional",
      title: "پیشہ ورانہ سفر اور تدریسی سرگرمیاں",
      content: contentMap.get("about_professional")?.content || "27 جولائی 2022 سے تاحال 'ٹیوشن ورلڈ' (Tuition World) سے وابستگی اور تدریسی خدمات جاری ہیں۔",
      isPlaceholder: false,
    },
    {
      id: "philosophy",
      title: "علم بانٹنے کا فلسفہ",
      content: contentMap.get("about_philosophy")?.content || "«سب سے افضل صدقہ یہ ہے کہ ایک مسلمان پہلے خود علم حاصل کرے پھر اپنے مسلمان بھائی کو سکھائے۔» (ابن ماجہ)",
      isPlaceholder: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header Banner */}
      <div className="text-start space-y-4 max-w-3xl border-b border-white/10 pb-8">
        <span className="text-sm sm:text-base font-bold text-sky ui-font tracking-wide block mb-2">سوانح حیات</span>
        <h1 className="text-4xl sm:text-6xl font-bold text-white urdu-title py-2">تحسین اللہ خان کا تعارف و فکری سفر</h1>
        <p className="text-slate-200 text-xl leading-[2.5]">
          سائنسی سچائیوں کی تلاش، فلکیات کا عام فہم ابلاغ اور کائنات کے اسرار سے پردہ اٹھانے کی علمی کاوشیں۔
        </p>
      </div>

      {/* Main Grid: Sticky Sidebar TOC + Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Table of Contents (Desktop) */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-6">
          <div className="bg-midnight/90 border border-white/10 rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-gold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold" />
              <span>فہرستِ عنوانات</span>
            </h2>
            <nav className="flex flex-col gap-1.5 text-sm">
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="px-3 py-2 rounded-xl text-slate-300 hover:text-gold hover:bg-white/5 transition-colors block"
                >
                  {sec.title}
                </a>
              ))}
            </nav>
          </div>

          {/* Photo Card */}
          <div className="relative h-80 rounded-3xl overflow-hidden border border-gold/30 shadow-xl">
            <Image
              src="/images/006.jpg"
              alt="تحسین اللہ خان"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>
        </aside>

        {/* Content Sections */}
        <div className="lg:col-span-8 space-y-10">
          {sections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="bg-midnight/60 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4 transition-all hover:border-gold/30"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-white urdu-title py-2">{sec.title}</h2>
                {sec.isPlaceholder ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-sm font-medium ui-font">
                    <AlertCircle className="w-4 h-4" />
                    <span>تصدیق طلب</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm font-medium ui-font">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>مصدقہ تفصیل</span>
                  </span>
                )}
              </div>

              <div className="text-slate-200 text-lg sm:text-xl leading-[2.6] space-y-3 font-nastaliq py-2">
                <p>{sec.content}</p>
              </div>

              {sec.isPlaceholder && (
                <div className="text-sm text-slate-300 bg-space-navy/80 p-4 rounded-xl border border-white/5 ui-font leading-relaxed">
                  یہ حصہ مالک کی حتمی تصدیق کے بعد مکمل کیا جائے گا۔ ایڈمن ڈیش بورڈ سے اس کی تفصیلات باآسانی تبدیل کی جا سکتی ہیں۔
                </div>
              )}
            </section>
          ))}

          {/* Gallery Moments inside About */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="relative h-64 rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/005.jpg"
                alt="تحسین اللہ خان - پاکستان یادگار"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/007.jpg"
                alt="تحسین اللہ خان - تعلیمی سرگرمیاں"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
