"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X, ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface SearchModalProps {
  onClose: () => void;
}

export default function SearchModal({ onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/articles?q=${encodeURIComponent(query.trim())}`);
    onClose();
  };

  const sampleSearches = ["ارٹیمس", "سپر مون", "محمد ذیشان", "سونا", "پیو ریسرچ", "وائجر 1", "بلیک ہول"];

  return (
    <div className="fixed inset-0 z-50 bg-space-navy/85 backdrop-blur-md flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-2xl bg-midnight border border-gold/40 rounded-2xl shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 text-slate-400 hover:text-white p-1"
          aria-label="بند کریں"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-xl font-bold text-gold mb-4 flex items-center gap-2">
          <Search className="w-5 h-5" />
          <span>سائنسی مضامین میں تلاش کریں</span>
        </h2>

        <form onSubmit={handleSubmit} className="relative">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="عنوان، موضوع یا سائنسی اصطلاح درج کریں..."
            className="w-full bg-space-navy/80 border border-white/20 focus:border-gold rounded-xl px-5 py-4 text-white text-lg placeholder-slate-400 outline-none transition-colors"
            dir="rtl"
          />
          <button
            type="submit"
            className="absolute left-3 top-3 px-5 py-2 rounded-lg bg-gold text-space-navy font-bold ui-font hover:bg-gold-light transition-colors"
          >
            تلاش
          </button>
        </form>

        <div className="mt-6">
          <div className="text-xs text-slate-400 ui-font mb-2">تجویز کردہ تلاشیں:</div>
          <div className="flex flex-wrap gap-2">
            {sampleSearches.map((term) => (
              <button
                key={term}
                onClick={() => {
                  setQuery(term);
                  router.push(`/articles?q=${encodeURIComponent(term)}`);
                  onClose();
                }}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-gold text-slate-300 hover:text-gold text-sm ui-font transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
