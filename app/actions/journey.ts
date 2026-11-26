"use server";

import prisma from "@/lib/prisma";
import { verifyAdminAuth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function saveTimelineMilestoneAction(data: {
  id?: string;
  title: string;
  description: string;
  dateFrom?: string;
  dateTo?: string;
  isCurrent?: boolean;
  confirmed?: boolean;
  sortOrder?: number;
}) {
  const session = await verifyAdminAuth();
  if (!session) throw new Error("غیر مجاز رسائی");

  if (data.id) {
    await prisma.timelineItem.update({
      where: { id: data.id },
      data,
    });
  } else {
    await prisma.timelineItem.create({
      data: {
        ...data,
        sortOrder: data.sortOrder || 0,
      },
    });
  }

  revalidatePath("/journey");
  revalidatePath("/admin/journey");
  return { success: true };
}

export async function deleteTimelineMilestoneAction(id: string) {
  const session = await verifyAdminAuth();
  if (!session) throw new Error("غیر مجاز رسائی");

  await prisma.timelineItem.delete({ where: { id } });
  revalidatePath("/journey");
  revalidatePath("/admin/journey");
  return { success: true };
}
