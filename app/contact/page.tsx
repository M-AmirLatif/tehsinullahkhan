import prisma from "@/lib/prisma";
import ContactForm from "./ContactForm";
import { ArrowUpRight, MessageSquare, Handshake, Users } from "lucide-react";

export const metadata = {
  title: "رابطہ اور تعاون | تحسین اللہ خان",
  description: "تحسین اللہ خان سے سائنسی ابلاغ، تعلیمی سوالات اور باہمی تعاون کے لیے رابطہ کیجیے۔",
};

export default async function ContactPage() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-start space-y-4 max-w-3xl border-b border-white/10 pb-8">
        <span className="text-sm sm:text-base font-bold text-gold ui-font tracking-wide block mb-2">رابطہ و مشاورت</span>
        <h1 className="text-4xl sm:text-6xl font-bold text-white urdu-title py-2">رابطہ اور سائنسی تعاون</h1>
        <p className="text-slate-200 text-xl leading-[2.5]">
          سائنسی مضامین، فلکیاتی سوالات یا تعلیمی و سائنسی ابلاغ میں باہمی تعاون کے لیے براہِ راست پیغام ارسال کریں۔
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left/Start: Contact Form */}
        <div className="lg:col-span-7 bg-midnight/70 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-2xl font-bold text-white">پیغام ارسال کریں</h2>
            <p className="text-sm text-slate-300 mt-1">
              آپ کا پیغام براہِ راست مصنف کے ان باکس میں محفوظ ہوتا ہے۔
            </p>
          </div>

          <ContactForm />
        </div>

        {/* Right/End: Social Cards & Collaboration Inquiries */}
        <div className="lg:col-span-5 space-y-8">
          {/* Social Profiles */}
          <div className="bg-midnight/70 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-bold text-gold flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>سوشل میڈیا چینلز</span>
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              تحسین اللہ خان سے مصدقہ سوشل میڈیا پلیٹ فارمز پر جڑیں:
            </p>

            <div className="space-y-3 pt-2 ui-font">
              <a
                href={settings?.facebookUrl || "https://www.facebook.com/tehsin.ullah.khan.970988"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-space-navy border border-white/10 hover:border-blue-500 group transition-all"
              >
                <div>
                  <strong className="text-white text-base block group-hover:text-blue-400">
                    آفیشل فیس بک اکاؤنٹ
                  </strong>
                  <span className="text-xs text-slate-400 block mt-0.5" dir="ltr">
                    tehsin.ullah.khan.970988
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
              </a>

              <a
                href={settings?.tiktokUrl || "https://tiktok.com/@123tehsin"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-space-navy border border-white/10 hover:border-pink-500 group transition-all"
              >
                <div>
                  <strong className="text-white text-base block group-hover:text-pink-400">
                    ٹک ٹاک پروفائل
                  </strong>
                  <span className="text-xs text-slate-400 block mt-0.5" dir="ltr">
                    @123tehsin
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-pink-400" />
              </a>
            </div>
          </div>

          {/* Professional Collaboration */}
          <div className="bg-midnight/70 border border-gold/30 rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-bold text-gold flex items-center gap-2">
              <Handshake className="w-5 h-5" />
              <span>پیشہ ورانہ تعاون و مشاورت</span>
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed font-nastaliq">
              تعلیمی اداروں، سائنسی تنظیموں اور طلبہ سوسائٹیز کے ساتھ فلکیاتی ورکشاپس، معلوماتی لیکچرز اور سائنس رائیٹنگ کے اشتراک کے لیے تجاویز خوش دلی سے قبول کی جاتی ہیں۔
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
