"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronRight, ChevronLeft } from "lucide-react";

interface LightboxProps {
  images: Array<{
    id: string;
    url: string;
    caption: string | null;
    alt: string | null;
  }>;
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ images, currentIndex, onClose, onNavigate }: LightboxProps) {
  const current = images[currentIndex];

  const handlePrev = useCallback(() => {
    // In RTL, prev is to the right
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const handleNext = useCallback(() => {
    // In RTL, next is to the left
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Mirrored arrows for RTL: ArrowRight goes to previous, ArrowLeft goes to next
      if (e.key === "ArrowRight") handlePrev();
      if (e.key === "ArrowLeft") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="تصویری منظر"
    >
      {/* Top Bar: Counter & Close */}
      <div className="flex items-center justify-between text-white z-10">
        <span className="text-sm font-bold text-gold ui-font">
          تصویر {currentIndex + 1} از {images.length}
        </span>
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-gold hover:text-space-navy transition-colors"
          aria-label="بند کریں"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center my-4">
        {/* Next/Prev Navigation Buttons (Mirrored for RTL) */}
        <button
          onClick={handlePrev}
          className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-midnight/80 hover:bg-gold hover:text-space-navy text-white border border-white/20 transition-all"
          aria-label="پچھلی تصویر"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="relative w-full h-full max-w-5xl max-h-[75vh]">
          <Image
            src={current.url}
            alt={current.alt || current.caption || "گیلری تصویر"}
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>

        <button
          onClick={handleNext}
          className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-midnight/80 hover:bg-gold hover:text-space-navy text-white border border-white/20 transition-all"
          aria-label="اگلی تصویر"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      {/* Caption at bottom */}
      <div className="text-center max-w-2xl mx-auto text-slate-200 text-base leading-relaxed py-2">
        {current.caption || current.alt}
      </div>
    </div>
  );
}
