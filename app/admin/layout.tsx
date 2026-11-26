import Link from "next/link";
import { getSession } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  FolderTree,
  Image as ImageIcon,
  BookOpen,
  Milestone,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  const navItems = [
    { href: "/admin", label: "ڈیش بورڈ", icon: LayoutDashboard },
    { href: "/admin/articles", label: "تمام مضامین", icon: FileText },
    { href: "/admin/articles/new", label: "نیا مضمون", icon: PlusCircle },
    { href: "/admin/categories", label: "موضوعات و کیٹیگریز", icon: FolderTree },
    { href: "/admin/media", label: "میڈیا لائبریری", icon: ImageIcon },
    { href: "/admin/gallery", label: "گیلری کیوریٹر", icon: ImageIcon },
    { href: "/admin/journey", label: "سائنسی سفر (ٹائم لائن)", icon: Milestone },
    { href: "/admin/book", label: "کتاب کی ترتیبات", icon: BookOpen },
    { href: "/admin/messages", label: "پیغامات و ان باکس", icon: Mail },
    { href: "/admin/settings", label: "سائٹ و بائیو ترتیبات", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-space-navy text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar Navigation (RTL Start / Right) */}
      <aside className="w-full md:w-64 bg-midnight border-s md:border-e border-white/10 p-4 sm:p-6 flex flex-col justify-between">
        <div className="space-y-6">
          {/* Logo / Admin Header */}
          <div className="border-b border-white/10 pb-4">
            <Link href="/admin" className="block text-start">
              <span className="text-xl font-bold text-white block">ایڈمن ڈیش بورڈ</span>
              <span className="text-xs text-gold ui-font block mt-0.5">تحسین اللہ خان CMS</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1 text-sm ui-font">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <Icon className="w-4 h-4 text-sky" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Info & Logout */}
        <div className="pt-6 border-t border-white/10 space-y-3 ui-font">
          <div className="text-xs text-slate-400">
            لاگ ان اکاؤنٹ: <span className="text-white font-medium">{session?.name || "ایڈمن"}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 text-xs text-sky hover:text-gold transition-colors"
            >
              <span>ویب سائٹ دیکھیں</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <form action={logoutAction}>
              <button
                type="submit"
                className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>لاگ آؤٹ</span>
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
