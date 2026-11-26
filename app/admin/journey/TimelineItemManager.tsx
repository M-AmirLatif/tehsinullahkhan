"use client";

import { useState } from "react";
import { saveTimelineMilestoneAction, deleteTimelineMilestoneAction } from "@/app/actions/journey";
import { CheckCircle2, Clock, Trash2, Plus, Save } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TimelineItemManager({ initialMilestones }: { initialMilestones: any[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initialMilestones);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newDateFrom, setNewDateFrom] = useState("");
  const [newConfirmed, setNewConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;
    setLoading(true);

    try {
      await saveTimelineMilestoneAction({
        title: newTitle.trim(),
        description: newDesc.trim(),
        dateFrom: newDateFrom.trim(),
        confirmed: newConfirmed,
        sortOrder: items.length + 1,
      });
      setNewTitle("");
      setNewDesc("");
      setNewDateFrom("");
      setNewConfirmed(false);
      router.refresh();
    } catch {
      alert("سنگ میل شامل کرنے میں خرابی پیش آئی۔");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("کیا آپ واقعی اس سنگ میل کو حذف کرنا چاہتے ہیں؟")) return;
    try {
      await deleteTimelineMilestoneAction(id);
      router.refresh();
    } catch {
      alert("حذف کرنے میں خرابی پیش آئی۔");
    }
  };

  return (
    <div className="space-y-8 ui-font">
      {/* Existing Items */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-midnight/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-3">
                <strong className="text-white text-base">{item.title}</strong>
                {item.confirmed ? (
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>مصدقہ</span>
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>تصدیق طلب</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-nastaliq">{item.description}</p>
              {item.dateFrom && (
                <span className="text-xs text-sky font-semibold block">{item.dateFrom}</span>
              )}
            </div>

            <button
              onClick={() => handleDelete(item.id)}
              className="p-2 rounded-lg bg-red-900/30 hover:bg-red-600 text-red-300 hover:text-white transition-colors self-end sm:self-auto"
              title="حذف کریں"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add New Milestone Form */}
      <form onSubmit={handleAdd} className="bg-midnight/90 border border-gold/30 rounded-3xl p-6 space-y-4">
        <h3 className="text-base font-bold text-gold flex items-center gap-2">
          <Plus className="w-4 h-4" />
          <span>نیا تعلیمی یا سائنسی سنگ میل شامل کریں</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-300 mb-1">عنوان سنگ میل *</label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="مثال: یونیورسٹی داخلہ / سائنسی پروجیکٹ"
              className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">تاریخ یا سال</label>
            <input
              type="text"
              value={newDateFrom}
              onChange={(e) => setNewDateFrom(e.target.value)}
              placeholder="مثال: 2024 یا مارچ 2025"
              className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2.5 text-white text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-slate-300 mb-1">تفصیل *</label>
          <textarea
            rows={2}
            required
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="مختصر وضاحت درج کریں..."
            className="w-full bg-space-navy border border-white/15 focus:border-gold rounded-xl px-4 py-2 text-white text-sm outline-none resize-none"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={newConfirmed}
              onChange={(e) => setNewConfirmed(e.target.checked)}
              className="w-4 h-4 rounded text-gold focus:ring-gold"
            />
            <span>یہ سنگ میل مصدقہ ہے (Confirmed)</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-xs shadow-lg transition-transform hover:scale-105 disabled:opacity-50"
          >
            سنگ میل شامل کریں
          </button>
        </div>
      </form>
    </div>
  );
}
