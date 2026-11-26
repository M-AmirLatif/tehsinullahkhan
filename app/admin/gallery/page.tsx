import prisma from "@/lib/prisma";
import Image from "next/image";
import { CheckCircle2, EyeOff, Sparkles } from "lucide-react";

export default async function AdminGalleryPage() {
  const galleryItems = await prisma.galleryItem.findMany({
    include: { mediaAsset: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white">گیلری کیوریٹر</h1>
        <p className="text-sm text-slate-400 mt-1 ui-font">
          عوامی گیلری میں شامل {galleryItems.length} منتخب و کیوریٹڈ تصاویر کی نگرانی۔
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryItems.map((item) => (
          <div
            key={item.id}
            className="bg-midnight/80 border border-white/10 rounded-2xl overflow-hidden p-4 flex gap-4 items-center"
          >
            <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-space-navy border border-white/10">
              <Image
                src={item.mediaAsset.url}
                alt={item.caption || "گیلری"}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>

            <div className="space-y-1.5 flex-1 min-w-0">
              <span className="px-2 py-0.5 rounded bg-sky/20 text-sky text-[11px] font-bold ui-font inline-block">
                {item.category}
              </span>
              <p className="text-xs text-white line-clamp-2 leading-relaxed">
                {item.caption || item.mediaAsset.alt}
              </p>
              <div className="text-[11px] text-emerald-400 flex items-center gap-1 ui-font">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>عوامی گیلری میں فعال</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
