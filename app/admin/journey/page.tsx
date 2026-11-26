import prisma from "@/lib/prisma";
import { Milestone, CheckCircle2, Clock } from "lucide-react";
import TimelineItemManager from "./TimelineItemManager";

export default async function AdminJourneyPage() {
  const milestones = await prisma.timelineItem.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white">سائنسی و تعلیمی ٹائم لائن</h1>
        <p className="text-sm text-slate-400 mt-1 ui-font">
          سنگ میل کی تفصیلات اور تصدیق شدہ ہونے کا اندراج۔
        </p>
      </div>

      <TimelineItemManager initialMilestones={milestones} />
    </div>
  );
}
