import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { getCmsContent } from "@/lib/cms-storage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolyo Arşivi",
  description:
    "Web yazılım & tasarım, sosyal medya, tanıtım filmi, afiş, kartvizit, katalog, ambalaj ve 3D animasyon çalışmalarımız.",
};

export default async function ProjectsArchivePage() {
  const cms = await getCmsContent();

  return (
    <div id="top" className="min-h-screen flex flex-col bg-obsidian">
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
