"use server";

import prisma from "@/lib/prisma";
import { verifyAdminAuth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateBookAction(data: {
  title: string;
  subtitle?: string;
  description?: string;
  authorIntro?: string;
  publisher?: string;
  year?: string;
  isbn?: string;
  price?: string;
  coverImage?: string;
  purchaseUrl?: string;
  published: boolean;
}) {
  const session = await verifyAdminAuth();
  if (!session) throw new Error("غیر مجاز رسائی");

  const existing = await prisma.book.findFirst();
  if (existing) {
    await prisma.book.update({
      where: { id: existing.id },
      data,
    });
  } else {
    await prisma.book.create({
      data,
    });
  }

  revalidatePath("/");
  revalidatePath("/book");
  revalidatePath("/admin/book");
  return { success: true };
}
