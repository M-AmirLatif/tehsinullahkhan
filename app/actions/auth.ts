"use server";

import prisma from "@/lib/prisma";
import { verifyPassword, createSession, destroySession } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "براہ کرم ای میل اور پاس ورڈ دونوں درج کریں۔" };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    if (!user) {
      return { error: "ای میل یا پاس ورڈ غلط ہے۔" };
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return { error: "ای میل یا پاس ورڈ غلط ہے۔" };
    }

    await createSession(user.id, user.email, user.name, user.role);
    return { success: true };
  } catch (err: any) {
    console.error("Login error:", err);
    return { error: "لاگ ان کے دوران تکنیکی مسئلہ پیش آیا۔" };
  }
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}
