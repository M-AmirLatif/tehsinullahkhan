"use client";

import { useState } from "react";
import { submitInquiry } from "@/app/actions/contact";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("عمومی سوال");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState(""); // hidden bot field
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError("براہ کرم تمام لازمی خانے پر کریں۔");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await submitInquiry({
        name,
        email,
        subject,
        message,
        source: "contact",
        honeypot,
      });

      if (res.success) {
        setSuccess(true);
      } else {
        setError(res.error || "پیغام بھیجنے میں خرابی پیش آئی۔");
      }
    } catch {
      setError("رابطہ منقطع ہو گیا۔ بعد میں کوشش فرمائیں۔");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="py-12 text-center space-y-4">
        <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
        <h3 className="text-2xl font-bold text-white">آپ کا پیغام کامیابی سے موصول ہو گیا!</h3>
        <p className="text-slate-300 text-base leading-relaxed max-w-md mx-auto">
          تحسین اللہ خان کو آپ کی ای میل اور پیغام کی تفصیلات موصول ہو چکی ہیں، جلد از جلد آپ کے درج کردہ ای میل پر جوابی رابطہ کیا جائے گا۔
        </p>
        <button
          onClick={() => {
            setSuccess(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-4 px-6 py-2.5 rounded-xl bg-gold text-space-navy font-bold text-sm ui-font hover:bg-gold-light transition-colors"
        >
          ایک اور پیغام بھیجیں
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-sm ui-font">
          {error}
        </div>
      )}

      {/* Honeypot field (hidden for users, bots fill it) */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="website_field"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5 ui-font">
            آپ کا نام *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: محمد احمد"
            className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-3 text-white outline-none text-base transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5 ui-font">
            ای میل ایڈریس *
          </label>
          <input
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-3 text-white outline-none text-base text-right transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5 ui-font">
          پیغام کا موضوع *
        </label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-3 text-white outline-none text-base ui-font transition-colors"
        >
          <option value="عمومی سوال">عمومی سوال</option>
          <option value="تعاون و اشتراک">تعاون و اشتراک</option>
          <option value="تدریس و لیکچر">تدریس و لیکچر</option>
          <option value="دیگر">دیگر</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5 ui-font">
          تفصیلی پیغام *
        </label>
        <textarea
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="اپنا تفصیلی سوال یا تجویز تحریر کریں..."
          className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-3 text-white outline-none text-base transition-colors resize-none font-nastaliq leading-relaxed"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-base ui-font shadow-lg shadow-gold/20 flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] disabled:opacity-50"
      >
        {loading ? (
          <span>ارسال ہو رہا ہے...</span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>پیغام ارسال کریں</span>
          </>
        )}
      </button>
    </form>
  );
}
