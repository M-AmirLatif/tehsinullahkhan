"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/app/actions/auth";
import { Lock, Mail, Telescope, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const res = await loginAction(formData);
      if (res?.error) {
        setError(res.error);
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("لاگ ان کے دوران خرابی پیش آئی۔");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-space-navy flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-midnight border border-gold/30 rounded-3xl p-8 sm:p-10 space-y-8 shadow-2xl relative">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mx-auto">
            <Telescope className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-white">ایڈمن پورٹل لاگ ان</h1>
          <p className="text-xs text-sky ui-font">تحسین اللہ خان — سائنسی پلیٹ فارم</p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs ui-font flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5 ui-font">
              ای میل ایڈریس
            </label>
            <div className="relative">
              <input
                type="email"
                required
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@tehsinkhan.pk"
                className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-3 text-white outline-none text-sm ui-font text-right transition-colors"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5 ui-font">
              پاس ورڈ
            </label>
            <div className="relative">
              <input
                type="password"
                required
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-space-navy/90 border border-white/15 focus:border-gold rounded-xl px-4 py-3 text-white outline-none text-sm ui-font text-right transition-colors"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light text-space-navy font-bold text-sm ui-font shadow-lg shadow-gold/20 transition-all disabled:opacity-50"
          >
            {loading ? "تصدیق ہو رہی ہے..." : "ڈیش بورڈ میں داخل ہوں"}
          </button>
        </form>

        <div className="text-center text-xs text-slate-400 ui-font border-t border-white/10 pt-4">
          محفوظ انتظامی رسائی · صرف مصنف اور ایڈمن کیلئے
        </div>
      </div>
    </div>
  );
}
