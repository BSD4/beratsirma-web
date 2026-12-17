import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { SEO_CONFIG, SEO_FAQS, SEO_KEYWORDS, SEO_SERVICE_OFFERS } from "@/data/seo";
import { ConsentAndAnalytics } from "@/components/ConsentAndAnalytics";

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
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  title: {
    default: SEO_CONFIG.defaultTitle,
    template: `%s | ${SEO_CONFIG.siteName}`,
  },
  description: SEO_CONFIG.defaultDescription,
  applicationName: SEO_CONFIG.siteName,
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE.name, url: SEO_CONFIG.siteUrl }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "business",
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SEO_CONFIG.siteUrl,
    siteName: SEO_CONFIG.siteName,
    title: SEO_CONFIG.ogTitle,
    description: SEO_CONFIG.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.ogTitle,
    description: SEO_CONFIG.ogDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: SEO_CONFIG.googleVerification,
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const envSocialLinks = (process.env.NEXT_PUBLIC_SOCIAL_LINKS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const socialLinks = Array.from(
    new Set(
      [SITE.instagramUrl, SITE.facebookUrl, ...envSocialLinks].filter(
        (u): u is string => Boolean(u && u.trim())
      )
    )
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SEO_CONFIG.siteUrl}/#website`,
        url: SEO_CONFIG.siteUrl,
        name: SEO_CONFIG.siteName,
        description: SEO_CONFIG.defaultDescription,
        inLanguage: "tr-TR",
        publisher: { "@id": `${SEO_CONFIG.siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SEO_CONFIG.siteUrl}/#person`,
        name: SITE.name,
        url: SEO_CONFIG.siteUrl,
        email: `mailto:${SITE.email}`,
        telephone: SITE.phoneRaw,
        jobTitle: SITE.roleTitle,
        description: SEO_CONFIG.defaultDescription,
        knowsLanguage: "tr",
        ...(socialLinks.length > 0 ? { sameAs: socialLinks } : {}),
        knowsAbout: [
          "Dijital Pazarlama ve 360 Derece Dijital Reklam",
          "Kurumsal Sosyal Medya Yönetimi",
          "Instagram ve Facebook Reklam Yönetimi",
          "Instagram WhatsApp ve Satış Reklamları",
          "Google Reklamları (Google Ads)",
          "SEO Hizmeti ve Google'da İlk Sayfaya Çıkma",
          "Google Haritalar Optimizasyonu (Yerel SEO)",
          "Ürün Fotoğraf ve Video Çekimi",
          "Kurumsal Firma ve Fabrika Tanıtım Filmi",
          "Instagram Reels Video Çekimi ve 3D Ürün Animasyonu",
          "Grafik Tasarım, Logo, Kurumsal Kimlik ve E-Katalog",
          "Ambalaj, Broşür, Afiş ve Baskı Tasarımı",
          "Kurumsal Web Sitesi, Çok Dilli Site ve E-Ticaret Kurulumu",
          "WhatsApp Yapay Zekâ Asistanı ve İş Otomasyonu",
          "Rakip Analizi ve Reklam Bütçe Yönetimi",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SEO_CONFIG.siteUrl}/#service`,
        name: `${SITE.name} — ${SITE.roleTitle}`,
        url: SEO_CONFIG.siteUrl,
        image: `${SEO_CONFIG.siteUrl}/opengraph-image`,
        telephone: SITE.phoneRaw,
        email: SITE.email,
        priceRange: "$$",
        description: SEO_CONFIG.defaultDescription,
        areaServed: {
          "@type": "Country",
          name: "Türkiye",
        },
        serviceType: [
          "Sosyal Medya Yönetimi ve Instagram Reklamları",
          "Google Ads Yönetimi ve SEO Hizmeti",
          "Ürün Fotoğraf Çekimi ve Kurumsal Tanıtım Filmi",
          "Grafik Tasarım, Kurumsal Kimlik ve Katalog Tasarımı",
          "Kurumsal Web Sitesi, E-Ticaret ve Yapay Zekâ Otomasyonu",
          "Rakip Analizi ve Reklam Bütçe Raporlama",
        ],
        founder: { "@id": `${SEO_CONFIG.siteUrl}/#person` },
        ...(socialLinks.length > 0 ? { sameAs: socialLinks } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Dijital Pazarlama, Reklam, Tasarım, Prodüksiyon ve Web Hizmetleri",
          itemListElement: SEO_SERVICE_OFFERS.map((offer) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: offer.name,
              description: offer.description,
              areaServed: "TR",
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SEO_CONFIG.siteUrl}/#faq`,
        mainEntity: SEO_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <html
      lang="tr"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLMs.txt — Berat Sırma"
        />
      </head>
      <body className="font-sans bg-obsidian text-[#F4F3EF] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <ConsentAndAnalytics
          gaId={SEO_CONFIG.gaMeasurementId}
          metaPixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID}
        />
      </body>
    </html>
  );
}
