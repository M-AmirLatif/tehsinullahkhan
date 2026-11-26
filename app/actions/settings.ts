"use server";

import prisma from "@/lib/prisma";
import { verifyAdminAuth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateSiteSettingsAction(data: {
  siteName: string;
  siteUrl: string;
  featuredQuote: string;
  quoteAttribution: string;
  bioShort: string;
  facebookUrl: string;
  tiktokUrl: string;
  institutionLink: string;
  workLink: string;
  institutionName: string;
  workName: string;
}) {
  const session = await verifyAdminAuth();
  if (!session) throw new Error("غیر مجاز رسائی");

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: data,
    create: { id: "default", ...data },
  });

  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/admin/settings");
  return { success: true };
}

export async function updatePageContentAction(id: string, content: string, isPlaceholder: boolean) {
  const session = await verifyAdminAuth();
  if (!session) throw new Error("غیر مجاز رسائی");

  await prisma.pageContent.update({
    where: { id },
    data: { content, isPlaceholder },
  });

  revalidatePath("/about");
  revalidatePath("/admin/settings");
  return { success: true };
}
