"use client";

import { useState } from "react";
import { updateBookAction } from "@/app/actions/book";
import { Save, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BookSettingsForm({ initialBook }: { initialBook: any }) {
  const router = useRouter();
  const [title, setTitle] = useState(initialBook?.title || "ستاروں کے اُس پار");
  const [subtitle, setSubtitle] = useState(initialBook?.subtitle || "اللہ اکبر کا مفہوم فلکیات کی روشنی میں");
  const [price, setPrice] = useState(initialBook?.price || "950 روپے");
  const [description, setDescription] = useState(initialBook?.description || "");
  const [publisher, setPublisher] = useState(initialBook?.publisher || "[مواد تصدیق کے بعد شامل کیا جائے گا]");
  const [year, setYear] = useState(initialBook?.year || "2026");
  const [isbn, setIsbn] = useState(initialBook?.isbn || "[مواد تصدیق کے بعد شامل کیا جائے گا]");
  const [coverImage, setCoverImage] = useState(initialBook?.coverImage || "/images/008.jpg");
  const [published, setPublished] = useState(Boolean(initialBook?.published ?? true));
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSaved(false);

    try {
      await updateBookAction({
        title,
        subtitle,
        price,
        description,
        publisher,
        year,
        isbn,
        coverImage,
        published,
      });
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert("محفوظ کرنے میں خرابی پیش آئی۔");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-midnight/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 ui-font">
      {saved && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>کتاب کے کوائف کامیابی سے اپ ڈیٹ ہو گئے!</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs text-slate-300 mb-1.5 font-medium">کتاب کا عنوان *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white font-nastaliq text-base outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-300 mb-1.5 font-medium">ذیلی عنوان</label>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white font-nastaliq text-base outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs text-slate-300 mb-1.5 font-medium">قیمت (Price) *</label>
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="مثال: 950 روپے"
            className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white text-sm outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-300 mb-1.5 font-medium">سالِ اشاعت</label>
          <input
            type="text"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white text-sm outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-300 mb-1.5 font-medium">ناشر (Publisher)</label>
          <input
            type="text"
            value={publisher}
            onChange={(e) => setPublisher(e.target.value)}
            className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white text-sm outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-slate-300 mb-1.5 font-medium">سرورق تصویر کا راستہ (Cover Path)</label>
        <input
          type="text"
          dir="ltr"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white text-sm outline-none"
        />
      </div>

      <div>
        <label className="block text-xs text-slate-300 mb-1.5 font-medium">کتاب کی تفصیل / سائنسی تعارف</label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white text-sm outline-none resize-none font-nastaliq leading-relaxed"
        />
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <label className="flex items-center gap-2 text-sm text-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 rounded text-gold focus:ring-gold"
          />
          <span>ویب سائٹ پر کتاب کا سیکشن فعال رکھیں</span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-sm flex items-center gap-2 shadow-lg transition-transform hover:scale-105 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? "محفوظ ہو رہا ہے..." : "تبدیلیاں محفوظ کریں"}</span>
        </button>
      </div>
    </form>
  );
}
