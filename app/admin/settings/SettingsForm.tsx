"use client";

import { useState } from "react";
import { updateSiteSettingsAction, updatePageContentAction } from "@/app/actions/settings";
import { Save, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SettingsForm({
  initialSettings,
  initialContents,
}: {
  initialSettings: any;
  initialContents: any[];
}) {
  const router = useRouter();
  const [siteName, setSiteName] = useState(initialSettings?.siteName || "");
  const [featuredQuote, setFeaturedQuote] = useState(initialSettings?.featuredQuote || "");
  const [quoteAttribution, setQuoteAttribution] = useState(initialSettings?.quoteAttribution || "ابن ماجہ");
  const [bioShort, setBioShort] = useState(initialSettings?.bioShort || "");
  const [facebookUrl, setFacebookUrl] = useState(initialSettings?.facebookUrl || "");
  const [tiktokUrl, setTiktokUrl] = useState(initialSettings?.tiktokUrl || "");
  const [institutionLink, setInstitutionLink] = useState(initialSettings?.institutionLink || "");
  const [workLink, setWorkLink] = useState(initialSettings?.workLink || "");
  const [institutionName, setInstitutionName] = useState(initialSettings?.institutionName || "");
  const [workName, setWorkName] = useState(initialSettings?.workName || "");
  const [contents, setContents] = useState(initialContents);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSaved(false);

    try {
      await updateSiteSettingsAction({
        siteName,
        siteUrl: initialSettings?.siteUrl || "http://localhost:3000",
        featuredQuote,
        quoteAttribution,
        bioShort,
        facebookUrl,
        tiktokUrl,
        institutionLink,
        workLink,
        institutionName,
        workName,
      });

      // Update page contents
      for (const item of contents) {
        await updatePageContentAction(item.id, item.content, item.isPlaceholder);
      }

      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert("ترتیبات محفوظ کرنے میں خرابی پیش آئی۔");
    } finally {
      setLoading(false);
    }
  };

  const handleContentChange = (index: number, newText: string, isPlaceholder: boolean) => {
    const updated = [...contents];
    updated[index] = { ...updated[index], content: newText, isPlaceholder };
    setContents(updated);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 ui-font">
      {saved && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>تمام ترتیبات اور سوانحی مواد کامیابی سے محفوظ ہو گئے!</span>
        </div>
      )}

      {/* Philosophy & Quotation */}
      <div className="bg-midnight/80 border border-gold/30 rounded-3xl p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-bold text-gold">علمی فلسفہ و نمایاں قول</h3>
        <div>
          <label className="block text-xs text-slate-300 mb-1.5 font-medium">
            قول کا متن (ابن ماجہ) *
          </label>
          <textarea
            rows={2}
            value={featuredQuote}
            onChange={(e) => setFeaturedQuote(e.target.value)}
            className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white font-nastaliq text-base outline-none resize-none leading-relaxed"
          />
        </div>
      </div>

      {/* Social & Institutional Links */}
      <div className="bg-midnight/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-bold text-white">سوشل میڈیا اور اداروں کے مصدقہ لنکس</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-300 mb-1">فیس بک پروفائل لنک</label>
            <input
              type="url"
              dir="ltr"
              value={facebookUrl}
              onChange={(e) => setFacebookUrl(e.target.value)}
              className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-1">ٹک ٹاک پروفائل لنک</label>
            <input
              type="url"
              dir="ltr"
              value={tiktokUrl}
              onChange={(e) => setTiktokUrl(e.target.value)}
              className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-1">ادارہ لنک (Power Of Student UST-Bannu)</label>
            <input
              type="url"
              dir="ltr"
              value={institutionLink}
              onChange={(e) => setInstitutionLink(e.target.value)}
              className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-1">ٹیوشن ورلڈ ورک لنک (Tuition World)</label>
            <input
              type="url"
              dir="ltr"
              value={workLink}
              onChange={(e) => setWorkLink(e.target.value)}
              className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white outline-none"
            />
          </div>
        </div>
      </div>

      {/* About Sections / Biography Placeholders */}
      <div className="bg-midnight/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
        <h3 className="text-base font-bold text-gold">سوانح و تعارف کے حصے (پلیس ہولڈرز ایڈٹنگ)</h3>

        <div className="space-y-6">
          {contents.map((item, idx) => (
            <div key={item.id} className="p-4 rounded-2xl bg-space-navy/70 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <strong className="text-sm text-white font-bold">{item.titleUr}</strong>
                <label className="flex items-center gap-1.5 text-xs text-amber-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.isPlaceholder}
                    onChange={(e) => handleContentChange(idx, item.content, e.target.checked)}
                    className="w-3.5 h-3.5 text-gold"
                  />
                  <span>پلیس ہولڈر ہے (تصدیق طلب)</span>
                </label>
              </div>

              <textarea
                rows={3}
                value={item.content}
                onChange={(e) => handleContentChange(idx, e.target.value, item.isPlaceholder)}
                className="w-full bg-midnight border border-white/10 focus:border-gold rounded-xl px-4 py-2 text-white text-sm outline-none resize-none font-nastaliq leading-relaxed"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-3 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-sm flex items-center gap-2 shadow-lg transition-transform hover:scale-105 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? "محفوظ ہو رہا ہے..." : "تمام ترتیبات محفوظ کریں"}</span>
        </button>
      </div>
    </form>
  );
}
