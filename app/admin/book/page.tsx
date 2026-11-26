import prisma from "@/lib/prisma";
import BookSettingsForm from "./BookSettingsForm";

export default async function AdminBookPage() {
  const book = await prisma.book.findFirst();

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white">کتاب کی تفصیلات و ترتیبات</h1>
        <p className="text-sm text-slate-400 mt-1 ui-font">
          تصنیف «ستاروں کے اُس پار» کے تمام کوائف، قیمت اور اشاعتی تفصیلات کی تدوین۔
        </p>
      </div>

      <BookSettingsForm initialBook={book} />
    </div>
  );
}
