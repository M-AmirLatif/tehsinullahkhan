import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import prisma from "@/lib/prisma";

export const viewport: Viewport = {
  themeColor: "#071426",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "تحسین اللہ خان | سائنسی تحریریں، کائنات اور فلکیات",
    template: "%s | تحسین اللہ خان",
  },
  description: "تحسین اللہ خان — بنوں سے تعلق رکھنے والے سائنس کمیونیکیٹر، جو اردو میں فلکیات، اسٹروفزکس اور سائنسی دریافتوں کو عام فہم انداز میں پیش کرتے ہیں۔",
  authors: [{ name: "تحسین اللہ خان", url: "https://www.facebook.com/tehsin.ullah.khan.970988" }],
  creator: "تحسین اللہ خان",
  publisher: "تحسین اللہ خان",
  openGraph: {
    type: "website",
    locale: "ur_PK",
    url: "/",
    siteName: "تحسین اللہ خان - سائنسی ابلاغ",
    title: "تحسین اللہ خان | سائنسی تحریریں اور فلکیات",
    description: "اردو زبان میں فلکیات، کائنات اور جدید سائنسی تحقیق کا پلیٹ فارم۔",
    images: [
      {
        url: "/images/004.jpg",
        width: 1200,
        height: 630,
        alt: "تحسین اللہ خان - پورٹریٹ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "تحسین اللہ خان | سائنسی تحریریں اور فلکیات",
    description: "اردو زبان میں فلکیات، کائنات اور جدید سائنسی تحقیق۔",
    images: ["/images/004.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } }).catch(() => null);

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings?.siteName || "تحسین اللہ خان - سائنسی تحریریں اور فلکیات",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    inLanguage: "ur-PK",
    description: settings?.bioShort,
    potentialAction: {
      "@type": "SearchAction",
      target: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/articles?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tehsin Ullah Khan",
    alternateName: "تحسین اللہ خان",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bannu",
      addressCountry: "PK",
    },
    sameAs: [
      settings?.facebookUrl || "https://www.facebook.com/tehsin.ullah.khan.970988",
      settings?.tiktokUrl || "https://tiktok.com/@123tehsin",
    ],
    description: "سائنس کمیونیکیٹر اور فلکیاتی مصنف",
  };

  return (
    <html lang="ur" dir="rtl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-space-navy text-slate-100 selection:bg-gold selection:text-space-navy relative">
        {/* Skip to Content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-gold focus:text-space-navy focus:rounded-md focus:font-bold ui-font"
        >
          براہ راست مواد پر جائیں
        </a>

        {/* Global Starfield Background */}
        <div className="fixed inset-0 pointer-events-none cosmic-starfield cosmic-drift opacity-40 z-0" aria-hidden="true" />

        {/* Header Navigation */}
        <Header settings={settings} />

        {/* Main Content Area */}
        <main id="main-content" className="flex-1 relative z-10">
          {children}
        </main>

        {/* Footer */}
        <Footer settings={settings} />
      </body>
    </html>
  );
}
