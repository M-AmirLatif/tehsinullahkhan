"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";

interface GalleryClientViewProps {
  initialItems: any[];
}

export default function GalleryClientView({ initialItems }: GalleryClientViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: "all", label: "تمام تصاویر" },
    { id: "ذاتی", label: "ذاتی تصاویر" },
    { id: "فلکیات", label: "فلکیات و کائنات" },
    { id: "خلائی", label: "خلائی مشنز" },
  ];

  const filtered =
    selectedCategory === "all"
      ? initialItems
      : initialItems.filter((item) => item.category === selectedCategory);

  const lightboxImages = filtered.map((item) => ({
    id: item.id,
    url: item.mediaAsset.url,
    caption: item.caption,
    alt: item.mediaAsset.alt,
  }));

  return (
    <div className="space-y-8">
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-start gap-2 ui-font">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-colors ${
              selectedCategory === c.id
                ? "bg-gold text-space-navy font-bold shadow-lg"
                : "bg-midnight/80 border border-white/10 text-slate-300 hover:text-white hover:border-gold"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {filtered.map((item, index) => (
          <div
            key={item.id}
            onClick={() => setLightboxIndex(index)}
            className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-midnight border border-white/10 hover:border-gold cursor-pointer transition-all duration-300 hover:-translate-y-1 shadow-lg"
          >
            <Image
              src={item.mediaAsset.url}
              alt={item.caption || item.mediaAsset.alt || "تصویر"}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-space-navy/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
              <span className="text-xs text-gold font-bold ui-font mb-1">{item.category}</span>
              <p className="text-xs text-white line-clamp-2 leading-relaxed">
                {item.caption || item.mediaAsset.alt}
              </p>
            </div>
          </div>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(idx) => setLightboxIndex(idx)}
        />
      )}
    </div>
  );
}
