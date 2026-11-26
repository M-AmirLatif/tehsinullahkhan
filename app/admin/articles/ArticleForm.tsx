"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import RtlEditor from "@/components/RtlEditor";
import { saveArticleAction } from "@/app/actions/articles";
import { generateAsciiSlug } from "@/lib/urdu";
import { Save, AlertCircle, Eye, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ArticleFormProps {
  categories: Array<{ id: string; nameUr: string; slug: string }>;
  article?: any;
}

export default function ArticleForm({ categories, article }: ArticleFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(article?.title || "");
  const [slug, setSlug] = useState(article?.slug || "");
  const [categoryId, setCategoryId] = useState(article?.categoryId || categories[0]?.id || "");
  const [coverImage, setCoverImage] = useState(article?.coverImage || "/postsimages/0123.jpg");
  const [contentHtml, setContentHtml] = useState(article?.contentHtml || "");
  const [status, setStatus] = useState(article?.status || "published");
  const [featured, setFeatured] = useState(Boolean(article?.featured));
  const [needsReview, setNeedsReview] = useState(Boolean(article?.needsReview));
  const [reviewNotes, setReviewNotes] = useState(article?.reviewNotes || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    if (!article) {
      setSlug(generateAsciiSlug(newTitle));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !contentHtml.trim()) {
      setError("براہ کرم عنوان اور مضمون کا متن دونوں درج فرمائیں۔");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await saveArticleAction({
        id: article?.id,
        title,
        slug,
        categoryId,
        coverImage,
        contentHtml,
        status,
        featured,
        needsReview,
        reviewNotes,
      });

      if (res?.success) {
        router.push("/admin/articles");
        router.refresh();
      }
    } catch {
      setError("محفوظ کرنے کے دوران خرابی پیش آئی۔");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/articles" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300">
            <ArrowRight className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-white">
            {article ? "مضمون کی تدوین" : "نیا سائنسی مضمون تحریر کریں"}
          </h1>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-sm ui-font flex items-center gap-2 shadow-lg transition-transform hover:scale-105 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? "محفوظ ہو رہا ہے..." : "محفوظ کریں"}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-sm ui-font flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Title Input */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-2 ui-font">
          عنوان مضمون (Urdu Title) *
        </label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="مثال: بلیک ہولز کے اسرار اور کشش ثقل کا اثر"
          className="w-full bg-midnight border border-white/15 focus:border-gold rounded-2xl px-5 py-3.5 text-white text-xl font-bold font-nastaliq outline-none transition-colors"
        />
      </div>

      {/* Slug & Category Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 ui-font">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-2">
            انگریزی URL سلگ (Slug) *
          </label>
          <input
            type="text"
            required
            dir="ltr"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="black-holes-gravity-intro"
            className="w-full bg-midnight border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-2">
            موضوع / کیٹیگری
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full bg-midnight border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-colors"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nameUr}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Cover Image URL */}
      <div className="ui-font">
        <label className="block text-xs font-medium text-slate-300 mb-2">
          سرورق تصویر کا راستہ (Cover Image Path)
        </label>
        <input
          type="text"
          dir="ltr"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          placeholder="/postsimages/0123.jpg"
          className="w-full bg-midnight border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-colors"
        />
        <p className="text-xs text-slate-400 mt-1">
          میڈیا لائبریری سے دستیاب تصویر کا راستہ یہاں درج کریں۔
        </p>
      </div>

      {/* RTL Rich Text Editor */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-2 ui-font">
          مضمون کا مکمل متن (RTL Editor) *
        </label>
        <RtlEditor content={contentHtml} onChange={(html) => setContentHtml(html)} />
      </div>

      {/* Status, Featured & Review Flags */}
      <div className="bg-midnight/70 border border-white/10 rounded-2xl p-6 space-y-4 ui-font">
        <h3 className="text-sm font-bold text-gold">اشاعت و تصدیق کی ترتیبات</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <label className="flex items-center gap-2 text-sm text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 rounded text-gold focus:ring-gold"
            />
            <span>ہوم پیج پر نمایاں تحریر</span>
          </label>

          <label className="flex items-center gap-2 text-sm text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={status === "published"}
              onChange={(e) => setStatus(e.target.checked ? "published" : "draft")}
              className="w-4 h-4 rounded text-gold focus:ring-gold"
            />
            <span>عوامی سطح پر شائع شدہ</span>
          </label>

          <label className="flex items-center gap-2 text-sm text-amber-300 cursor-pointer">
            <input
              type="checkbox"
              checked={needsReview}
              onChange={(e) => setNeedsReview(e.target.checked)}
              className="w-4 h-4 rounded text-amber-400 focus:ring-amber-400"
            />
            <span>تصدیق طلب ہے (Needs Review)</span>
          </label>
        </div>

        {needsReview && (
          <div>
            <label className="block text-xs font-medium text-amber-300 mb-1">
              تصدیق کے حوالے سے نوٹ / تفصیلات:
            </label>
            <input
              type="text"
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              placeholder="مثال: تاریخ اشاعت، ونگ کمانڈر کے عہدے کی تصدیق درکار ہے..."
              className="w-full bg-space-navy border border-amber-500/40 focus:border-amber-400 rounded-xl px-4 py-2 text-white text-sm outline-none"
            />
          </div>
        )}
      </div>
    </form>
  );
}
