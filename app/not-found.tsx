import Link from "next/link";
import { Compass, Telescope, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-lg bg-midnight/80 border border-gold/30 rounded-3xl p-8 sm:p-12 space-y-6 shadow-2xl relative overflow-hidden">
        {/* Decorative galaxy glow */}
        <div className="w-20 h-20 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mx-auto">
          <Telescope className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-4xl font-bold text-gold font-sans">404</span>
          <h1 className="text-3xl font-bold text-white">صفحہ کائنات میں گم ہو گیا ہے!</h1>
          <p className="text-slate-300 text-base leading-relaxed font-nastaliq">
            آپ جس صفحے کو تلاش کر رہے ہیں، وہ وجود نہیں رکھتا یا اس کا پتہ تبدیل ہو چکا ہے۔
          </p>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4 ui-font">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-sm flex items-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>مرکزی صفحہ پر جائیں</span>
          </Link>

          <Link
            href="/articles"
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm flex items-center gap-2 transition-colors"
          >
            <span>تمام تحریریں</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
