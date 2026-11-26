import prisma from "@/lib/prisma";
import GalleryClientView from "./GalleryClientView";

export const metadata = {
  title: "تصویری گیلری | تحسین اللہ خان",
  description: "فلکیات، کائنات، خلائی مشنز اور سائنسی سرگرمیوں پر مبنی مستند تصویری ذخیرہ۔",
};

export default async function GalleryPage() {
  const items = await prisma.galleryItem.findMany({
    where: { visible: true },
    include: { mediaAsset: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-start space-y-4 max-w-3xl border-b border-white/10 pb-8">
        <span className="text-sm sm:text-base font-bold text-sky ui-font tracking-wide block mb-2">تصویری ذخیرہ</span>
        <h1 className="text-4xl sm:text-6xl font-bold text-white urdu-title py-2">سائنسی و معلوماتی تصویری گیلری</h1>
        <p className="text-slate-200 text-xl leading-[2.5]">
          تحسین اللہ خان کے ذاتی لمحات، فلکیاتی مشاہدات، کہکشاؤں اور خلائی مشنز کی منتخب تصاویر کا مجموعہ۔
        </p>
      </div>

      <GalleryClientView initialItems={items} />
    </div>
  );
}
