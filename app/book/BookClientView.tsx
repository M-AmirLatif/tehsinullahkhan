"use client";

import { useState } from "react";
import Image from "next/image";
import BookOrderModal from "@/components/BookOrderModal";
import { BookOpen, Sparkles, Send, CheckCircle2 } from "lucide-react";

interface BookClientViewProps {
  book: any;
}

export default function BookClientView({ book }: BookClientViewProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const title = book?.title || "ستاروں کے اُس پار";
  const subtitle = book?.subtitle || "اللہ اکبر کا مفہوم فلکیات کی روشنی میں";
  const price = book?.price || "950 روپے";
  const cover = book?.coverImage || "/images/008.jpg";

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Book Cover Container */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-72 sm:w-80 h-[450px] rounded-3xl overflow-hidden border-2 border-gold shadow-2xl shadow-gold/20 group">
            <Image
              src={cover}
              alt={title}
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 288px, 320px"
            />
          </div>
        </div>

        {/* Book Metadata & Description */}
        <div className="lg:col-span-7 space-y-8 text-start">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-sm font-bold ui-font mb-2">
              <Sparkles className="w-4 h-4" />
              <span>مصنف کی مستند تصنیف</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-white urdu-title py-2">{title}</h2>
            <h3 className="text-2xl sm:text-3xl text-sky font-bold py-1">{subtitle}</h3>
          </div>

          <div className="bg-midnight/70 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4">
            <h4 className="text-xl font-bold text-gold">کتاب کا تعارف و سائنسی پس منظر</h4>
            <p className="text-slate-200 text-lg sm:text-xl leading-[2.6] font-nastaliq py-2">
              {book?.description ||
                `کائنات کی وسعتوں میں موجود ہر ذرہ، ہر کہکشاں اور ہر توانائی کا منبع ایک ایسی لا محدود قوت کی نشاندہی کرتا ہے جو انسانی فہم سے بالاتر ہے یہی حقیقت "اللہ اکبر" کے مفہوم کو سائنسی طور پر بیان کرتی ہے۔ بگ بینگ سے لے کر کوانٹم فزکس تک، ہر سائنسی نظریہ اس حقیقت کی تصدیق کرتا ہے۔`}
            </p>
          </div>

          {/* Quick Details Table */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm ui-font">
            <div className="p-4 rounded-2xl bg-midnight border border-white/5 space-y-1">
              <span className="text-slate-400 block text-xs">مصنف</span>
              <strong className="text-white text-base block font-bold">تحسین اللہ خان</strong>
            </div>

            <div className="p-4 rounded-2xl bg-midnight border border-white/5 space-y-1">
              <span className="text-slate-400 block text-xs">قیمت</span>
              <strong className="text-gold text-base block font-bold">{price}</strong>
            </div>

            <div className="p-4 rounded-2xl bg-midnight border border-white/5 space-y-1">
              <span className="text-slate-400 block text-xs">سالِ اشاعت</span>
              <strong className="text-white text-base block font-bold">{book?.year || "2026"}</strong>
            </div>
          </div>

          {/* Order Inquiry Trigger */}
          <div className="pt-2">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-lg ui-font shadow-lg shadow-gold/20 flex items-center justify-center gap-2 transition-transform hover:scale-105"
            >
              <Send className="w-5 h-5" />
              <span>کتاب کی خریداری / ترسیل کی معلومات حاصل کریں</span>
            </button>
            <p className="text-sm text-slate-300 ui-font mt-2 text-start">
              * براہ راست کوئی ادائیگی آن لائن نہیں لی جاتی؛ آپ کی استفسار موصول ہونے کے بعد ترسیل کا طریقہ کار فراہم کیا جائے گا۔
            </p>
          </div>
        </div>
      </div>

      {modalOpen && (
        <BookOrderModal
          bookTitle={title}
          bookPrice={price}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
