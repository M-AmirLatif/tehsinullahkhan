import prisma from "@/lib/prisma";
import { Mail, CheckCircle2, Trash2 } from "lucide-react";
import { formatUrduDate } from "@/lib/urdu";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white">پیغامات و ان باکس</h1>
        <p className="text-sm text-slate-400 mt-1 ui-font">
          رابطہ فارم اور کتاب کے آرڈر استفسار کے تمام موصولہ پیغامات ({messages.length})۔
        </p>
      </div>

      <div className="space-y-4">
        {messages.length > 0 ? (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-6 rounded-2xl border transition-all ${
                msg.isRead ? "bg-midnight/60 border-white/5" : "bg-midnight border-gold/40 shadow-lg"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3 ui-font">
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="text-base text-white">{msg.name}</strong>
                    <span className="text-xs text-sky font-sans" dir="ltr">
                      &lt;{msg.email}&gt;
                    </span>
                  </div>
                  <span className="text-xs text-gold font-medium mt-0.5 block">{msg.subject}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">{formatUrduDate(msg.createdAt)}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      msg.source === "book_inquiry"
                        ? "bg-gold/20 text-gold"
                        : "bg-sky/20 text-sky"
                    }`}
                  >
                    {msg.source === "book_inquiry" ? "کتاب آرڈر" : "رابطہ پیغام"}
                  </span>
                </div>
              </div>

              <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-nastaliq">
                {msg.message}
              </p>
            </div>
          ))
        ) : (
          <div className="py-16 text-center text-slate-400 ui-font bg-midnight/40 rounded-3xl border border-white/10">
            ان باکس میں فی الوقت کوئی نیا پیغام نہیں ہے۔
          </div>
        )}
      </div>
    </div>
  );
}
