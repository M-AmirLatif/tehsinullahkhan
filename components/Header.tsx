"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, BookOpen, User, Compass, Image as ImageIcon, Mail, Home } from "lucide-react";
import SearchModal from "./SearchModal";

interface HeaderProps {
  settings?: any;
}

export default function Header({ settings }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Safe check: Don't render public header inside admin portal
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { href: "/", label: "ہوم", icon: Home },
    { href: "/about", label: "تعارف", icon: User },
    { href: "/articles", label: "تحریریں", icon: BookOpen },
    { href: "/journey", label: "سفر", icon: Compass },
    { href: "/book", label: "کتاب", icon: BookOpen },
    { href: "/gallery", label: "گیلری", icon: ImageIcon },
    { href: "/contact", label: "رابطہ", icon: Mail },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-space-navy/95 backdrop-blur-md border-b border-gold/20 shadow-lg py-3"
            : "bg-gradient-to-b from-space-navy/90 via-space-navy/50 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Name Wordmark (RTL Start / Right) */}
          <Link href="/" className="group flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full border border-gold/40 flex items-center justify-center bg-midnight/80 group-hover:border-gold transition-colors shrink-0">
              <span className="text-gold text-xl font-bold">ت</span>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-2xl sm:text-3xl font-bold text-white group-hover:text-gold transition-colors block leading-tight">
                تحسین اللہ خان
              </span>
              <span className="text-sm sm:text-base text-sky font-medium ui-font block mt-1.5 leading-normal">
                سائنس و فلکیاتی ابلاغ
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-base lg:text-lg transition-all duration-200 relative ${
                    active
                      ? "text-gold font-bold bg-white/5"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 inset-x-3 h-0.5 bg-gold rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Search Button & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-lg text-slate-300 hover:text-gold hover:bg-white/5 transition-colors"
              aria-label="تلاش کریں"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-gold hover:bg-white/5 transition-colors"
              aria-label={mobileMenuOpen ? "مینو بند کریں" : "مینو کھولیں"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (From Right) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-space-navy/80 backdrop-blur-md flex justify-end">
          <div className="w-4/5 max-w-sm h-full bg-midnight border-s border-gold/20 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div>
                  <div className="text-xl font-bold text-white">تحسین اللہ خان</div>
                  <div className="text-xs text-sky ui-font">سائنسی و فلکیاتی پلیٹ فارم</div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-white"
                  aria-label="بند کریں"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg transition-colors ${
                        active
                          ? "bg-gold/15 text-gold font-bold"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon className="w-5 h-5 text-sky" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-white/10 pt-4 text-xs text-slate-400 ui-font text-center">
              علم بانٹنا سب سے افضل صدقہ ہے
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </>
  );
}
