import prisma from "@/lib/prisma";
import SettingsForm from "./SettingsForm";

export default async function AdminSettingsPage() {
  const [settings, pageContents] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: "default" } }),
    prisma.pageContent.findMany(),
  ]);

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white">سائٹ و بائیو ترتیبات</h1>
        <p className="text-sm text-slate-400 mt-1 ui-font">
          سوشل میڈیا لنکس، فلسفہ، تعارف اور سوانحی پلیس ہولڈرز کی تدوین۔
        </p>
      </div>

      <SettingsForm initialSettings={settings} initialContents={pageContents} />
    </div>
  );
}
