import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { getCmsContent } from "@/lib/cms-storage";
import { SEO_CONFIG } from "@/data/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolyo — Sosyal Medya, Web Sitesi, Video Çekimi & Grafik Tasarım İşleri",
  description:
    "Berat Sırma portfolyo: firma web sitesi, sosyal medya reklam tasarımları, Reels video çekimleri, kurumsal tanıtım filmi, katalog, broşür, afiş, ambalaj ve 3D animasyon çalışmaları.",
  keywords: [
    "Berat Sırma portfolyo",
    "sosyal medya tasarım örnekleri",
    "tanıtım filmi örnekleri",
    "ürün video çekimi örnekleri",
    "reels video çekimi",
    "katalog ve broşür tasarımı",
    "ambalaj ve logo tasarımı",
    "firma web sitesi örnekleri",
  ],
  alternates: {
    canonical: "/projeler",
  },
  openGraph: {
    title: "Portfolyo | Berat Sırma",
    description:
      "Sosyal medya tasarımları, tanıtım filmleri, ürün videoları, grafik-baskı tasarımları ve firma web siteleri.",
    url: `${SEO_CONFIG.siteUrl}/projeler`,
  },
};

export default async function ProjectsArchivePage() {
  const cms = await getCmsContent();
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: SEO_CONFIG.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolyo Arşivi",
        item: `${SEO_CONFIG.siteUrl}/projeler`,
      },
    ],
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar site={cms.site} />
      <main className="flex-1 pt-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A7AEBA] hover:text-[#DFBE82] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Ana Sayfaya Dön</span>
          </Link>
        </div>
        <ProjectsSection data={cms.portfolioSection} showAll />
        <ContactSection contact={cms.contact} site={cms.site} />
      </main>
      <Footer site={cms.site} copyrightName={cms.footer.copyrightName} />
    </div>
  );
}
