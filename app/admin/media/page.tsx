import prisma from "@/lib/prisma";
import Image from "next/image";
import { ShieldCheck, AlertTriangle } from "lucide-react";
import { QUARANTINED_FILES } from "@/scripts/import-content";

export default async function AdminMediaPage() {
  const mediaAssets = await prisma.mediaAsset.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white">میڈیا لائبریری</h1>
        <p className="text-sm text-slate-400 mt-1 ui-font">
          تمام سائنسی و ذاتی تصویری اثاثہ جات کی باضابطہ فہرست۔
        </p>
      </div>

      {/* Privacy Quarantine Status Banner */}
      <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-5 flex items-start gap-3 ui-font">
        <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="text-emerald-300 text-sm block font-bold">
            پرائیویسی اور حساس ڈیٹا پروٹیکشن فعال ہے
          </strong>
          <p className="text-xs text-slate-300 leading-relaxed">
            مجموعی طور پر {QUARANTINED_FILES.size} حساس اور نجی فائلیں (جن میں شناختی کارڈز، بینک ٹرانزیکشن کی رسیدیں، فون نمبرز اور ہسپتال کے حساس مناظر شامل ہیں) کو مستقل طور پر قرنطینہ (Quarantine) کر کے ویب سائٹ اور ڈیٹا بیس سے مکمل خارج رکھا گیا ہے۔
          </p>
        </div>
      </div>

      {/* Media Grid */}
      <div className="space-y-4">
        <div className="text-sm text-slate-400 ui-font">
          کل فعال و محفوظ میڈیا اثاثہ جات: {mediaAssets.length}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {mediaAssets.slice(0, 48).map((asset) => (
            <div
              key={asset.id}
              className="bg-midnight/70 border border-white/10 rounded-2xl overflow-hidden p-2 space-y-2 group"
            >
              <div className="relative h-28 w-full rounded-xl overflow-hidden bg-space-navy">
                <Image
                  src={asset.url}
                  alt={asset.alt || asset.filename}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                  sizes="(max-width: 640px) 50vw, 16vw"
                />
              </div>
              <div className="text-[11px] text-slate-400 truncate ui-font" dir="ltr">
                {asset.filename}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
