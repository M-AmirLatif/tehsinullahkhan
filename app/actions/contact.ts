"use server";

import prisma from "@/lib/prisma";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().min(2, "نام کم از کم 2 حروف پر مشتمل ہونا چاہیے"),
  email: z.string().email("درست ای میل ایڈریس درج کریں"),
  subject: z.string().min(3, "موضوع درج کریں"),
  message: z.string().min(5, "پیغام کم از کم 5 حروف پر مشتمل ہونا چاہیے"),
  source: z.string().default("contact"),
  honeypot: z.string().optional(),
});

export async function submitInquiry(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  source?: string;
  honeypot?: string;
}) {
  try {
    // Honeypot check (anti-bot)
    if (data.honeypot) {
      // Silently ignore bot submissions
      return { success: true };
    }

    const validated = inquirySchema.parse(data);

    await prisma.contactMessage.create({
      data: {
        name: validated.name.trim(),
        email: validated.email.trim().toLowerCase(),
        subject: validated.subject.trim(),
        message: validated.message.trim(),
        source: validated.source,
      },
    });

    return { success: true };
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0]?.message || "درج کردہ معلومات درست نہیں ہیں۔" };
    }
    return { success: false, error: "سرور سے رابطہ قائم نہیں ہو سکا۔ بعد میں دوبارہ کوشش فرمائیں۔" };
  }
}
