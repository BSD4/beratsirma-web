import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0C0E11",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.roleTitle}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Berat Sırma",
    "Büyüme Stratejileri",
    "Dijital Pazarlama Danışmanlığı",
    "Dijital Dönüşüm",
    "KOBİ Büyüme Danışmanı",
    "Veri Analitiği ve İş Zekâsı",
    "Marka Yönetimi",
    "Yapay Zekâ ve Otomasyon",
    "Stratejik İş Ortağı",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Veriden Stratejiye. Ölçülebilir Büyümeye.`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.roleTitle}`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phoneRaw,
    jobTitle: SITE.roleTitle,
    description: SITE.description,
    knowsAbout: [
      "Growth Marketing",
      "Dijital Pazarlama",
      "Marka Yönetimi",
      "Veri Analitiği ve İş Zekâsı",
      "Dijital Dönüşüm",
      "Yapay Zekâ ve Otomasyon",
      "İş Geliştirme",
      "E-Ticaret",
    ],
  };

  return (
    <html
      lang="tr"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-obsidian text-[#F4F3EF] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
