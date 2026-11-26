"use client";

import { useState } from "react";
import { BookOpen, X, CheckCircle, Send } from "lucide-react";
import { submitInquiry } from "@/app/actions/contact";

interface BookOrderModalProps {
  bookTitle: string;
  bookPrice?: string | null;
  onClose: () => void;
}

export default function BookOrderModal({ bookTitle, bookPrice, onClose }: BookOrderModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      setError("براہ کرم نام اور ای میل درج کریں۔");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await submitInquiry({
        name,
        email,
        subject: `کتاب آرڈر استفسار: ${bookTitle}`,
        message: `کتاب: ${bookTitle} (${bookPrice || "قیمت معلوم نہیں"})\nرابطہ نمبر: ${phone}\nپیغام: ${message}`,
        source: "book_inquiry",
      });

      if (res.success) {
        setSuccess(true);
      } else {
        setError(res.error || "درخواست بھیجنے میں خرابی پیش آئی۔");
      }
    } catch {
      setError("رابطہ منقطع ہو گیا۔ بعد میں کوشش فرمائیں۔");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-space-navy/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-midnight border border-gold/40 rounded-3xl p-6 sm:p-8 relative shadow-2xl animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 text-slate-400 hover:text-white"
          aria-label="بند کریں"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">کتاب کی دستیابی / آرڈر استفسار</h3>
            <p className="text-xs text-sky ui-font">{bookTitle}</p>
          </div>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-xl font-bold text-white">آپ کا پیغام کامیابی سے موصول ہو گیا!</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              تحسین اللہ خان کو آپ کی استفسار موصول ہو چکی ہے، کتاب کی ترسیل یا دستیابی کے حوالے سے آپ سے جلد رابطہ کیا جائے گا۔
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded-xl bg-gold text-space-navy font-bold ui-font hover:bg-gold-light transition-colors"
            >
              ٹھیک ہے
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-900/30 border border-red-500/40 text-red-200 text-sm ui-font">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1 ui-font">
                آپ کا پورا نام *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: محمد احمد"
                className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white outline-none text-sm ui-font transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1 ui-font">
                  ای میل ایڈریس *
                </label>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white outline-none text-sm ui-font text-right transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1 ui-font">
                  موبائل / واٹس ایپ نمبر
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03001234567"
                  className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white outline-none text-sm ui-font text-right transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1 ui-font">
                پتہ یا اضافی پیغام
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="شہر کا نام یا کوئی سوال درج کریں..."
                className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white outline-none text-sm ui-font transition-colors resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold ui-font flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <span>ارسال ہو رہا ہے...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>آرڈر استفسار ارسال کریں</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
