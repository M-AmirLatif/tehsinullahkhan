import Image from "next/image";
import prisma from "@/lib/prisma";
import BookClientView from "./BookClientView";

export const metadata = {
  title: "ستاروں کے اُس پار | تحسین اللہ خان",
  description: "تحسین اللہ خان کی تصنیف: ستاروں کے اُس پار — اللہ اکبر کا مفہوم فلکیات کی روشنی میں۔",
};

export default async function BookPage() {
  const book = await prisma.book.findFirst({
    where: { published: true },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-start space-y-3 max-w-3xl border-b border-white/10 pb-6">
        <span className="text-xs font-bold text-gold ui-font tracking-wide">کتاب اور اشاعت</span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white">ستاروں کے اُس پار</h1>
        <p className="text-slate-300 text-lg leading-relaxed">
          اللہ اکبر کا مفہوم فلکیات کی روشنی میں — تحسین اللہ خان کی خصوصی علمی و سائنسی کاوش۔
        </p>
      </div>

      <BookClientView book={book} />
    </div>
  );
}
