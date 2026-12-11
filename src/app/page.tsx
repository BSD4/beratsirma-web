import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { KobiValueSection } from "@/components/KobiValueSection";
import { PillarsSection } from "@/components/PillarsSection";
import { ReferencesSection } from "@/components/ReferencesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { getCmsContent } from "@/lib/cms-storage";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getCmsContent();

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar site={cms.site} />
      <main className="flex-1">
        <Hero hero={cms.hero} roleBadge={cms.site.roleBadge} />
        <KobiValueSection data={cms.problems} />
        <PillarsSection data={cms.servicesSection} />
        <ReferencesSection data={cms.referencesSection} />
        <ProjectsSection data={cms.portfolioSection} />
        <AboutSection data={cms.about} />
        <FaqSection />
        <ContactSection contact={cms.contact} site={cms.site} />
      </main>
      <Footer site={cms.site} copyrightName={cms.footer.copyrightName} />
    </div>
  );
}
