"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

interface FooterProps {
  settings?: any;
}

export default function Footer({ settings }: FooterProps) {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // Safe check: Don't render public footer inside admin portal
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  const categories = [
    { label: "فلکیات", href: "/articles?category=astronomy" },
    { label: "نظامِ شمسی", href: "/articles?category=solar-system" },
    { label: "کائنات اور کہکشائیں", href: "/articles?category=universe-and-galaxies" },
    { label: "خلائی مشنز", href: "/articles?category=space-missions" },
    { label: "فزکس", href: "/articles?category=physics" },
    { label: "سائنسی دریافتیں", href: "/articles?category=scientific-discoveries" },
  ];

  return (
    <footer className="bg-space-navy border-t border-gold/20 pt-16 pb-12 relative z-10 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Bio & Wordmark */}
          <div className="md:col-span-1 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white urdu-title">تحسین اللہ خان</h2>
            <p className="text-base text-slate-300 leading-[2.5]">
              بنوں، پاکستان سے تعلق رکھنے والے سائنس کمیونیکیٹر، جو اردو میں فلکیات، کائنات اور جدید سائنسی تحقیق کو عام فہم انداز میں پیش کرتے ہیں۔
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings?.facebookUrl || "https://www.facebook.com/tehsin.ullah.khan.970988"}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-midnight border border-white/10 hover:border-gold text-sky hover:text-gold text-base ui-font flex items-center gap-1.5 transition-colors"
              >
                <span>فیس بک</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={settings?.tiktokUrl || "https://tiktok.com/@123tehsin"}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-midnight border border-white/10 hover:border-gold text-sky hover:text-gold text-base ui-font flex items-center gap-1.5 transition-colors"
              >
                <span>ٹک ٹاک</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-gold mb-4">اہم صفحات</h3>
            <ul className="space-y-3 text-base">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  ہوم پیج
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  سوانح اور تعارف
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-white transition-colors">
                  تمام سائنسی تحریریں
                </Link>
              </li>
              <li>
                <Link href="/journey" className="hover:text-white transition-colors">
                  سائنسی و تعلیمی سفر
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-white transition-colors">
                  کتاب: ستاروں کے اُس پار
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  تصویری گیلری
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  رابطہ اور تعاون
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h3 className="text-lg font-bold text-gold mb-4">موضوعات</h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="hover:text-white transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Featured Quotation */}
          <div className="bg-midnight/60 border border-gold/30 rounded-2xl p-5 space-y-3">
            <span className="text-gold text-2xl font-serif">«</span>
            <blockquote className="text-sm text-slate-200 leading-relaxed font-nastaliq">
              {settings?.featuredQuote ||
                "سب سے افضل صدقہ یہ ہے کہ ایک مسلمان پہلے خود علم حاصل کرے پھر اپنے مسلمان بھائی کو سکھائے۔"}
            </blockquote>
            <div className="text-xs text-sky font-bold ui-font text-end">
              — {settings?.quoteAttribution || "ابن ماجہ"}
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 ui-font gap-4">
          <div>
            تمام جملہ حقوق بحق © {currentYear} تحسین اللہ خان محفوظ ہیں۔
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin/login" className="hover:text-gold transition-colors">
              ایڈمن پورٹل
            </Link>
            <span>·</span>
            <Link href="/sitemap.xml" className="hover:text-gold transition-colors">
              سائٹ میپ
            </Link>
            <span>·</span>
            <Link href="/feed.xml" className="hover:text-gold transition-colors">
              آر ایس ایس
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
