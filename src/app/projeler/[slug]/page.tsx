import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROJECTS } from "@/data/site";
import { SEO_CONFIG } from "@/data/seo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Proje Bulunamadı" };
  const pageUrl = `${SEO_CONFIG.siteUrl}/projeler/${project.slug}`;
  return {
    title: `${project.title} — ${project.client}`,
    description: project.summary,
    keywords: [
      project.client,
      project.sector,
      project.category,
      "Berat Sırma",
      "dijital pazarlama vaka çalışması",
      "kurumsal proje örneği",
    ],
    alternates: {
      canonical: `/projeler/${project.slug}`,
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: `${project.title} | Berat Sırma`,
      description: project.summary,
      images: [
        {
          url: project.image,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SEO_CONFIG.siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Portfolyo Arşivi",
            item: `${SEO_CONFIG.siteUrl}/projeler`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${SEO_CONFIG.siteUrl}/projeler/${project.slug}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        url: `${SEO_CONFIG.siteUrl}/projeler/${project.slug}`,
        image: project.image.startsWith("http")
          ? project.image
          : `${SEO_CONFIG.siteUrl}${project.image}`,
        creator: { "@type": "Person", name: "Berat Sırma", url: SEO_CONFIG.siteUrl },
        genre: project.category,
        about: project.sector,
      },
    ],
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-obsidian text-[#F4F3EF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Link
            href="/projeler"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A7AEBA] hover:text-[#D9B675] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Tüm Çalışmalara Dön</span>
          </Link>

          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#D9B675] uppercase tracking-wider">
                <span>{project.sector}</span>
                <span className="text-white/25">·</span>
                <span>{project.category}</span>
                <span className="text-white/25">·</span>
                <span>{project.year}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl leading-[1.08] text-[#F4F3EF]">
                {project.title}
              </h1>

              <p className="text-sm font-medium text-[#A7AEBA]">
                Referans: {project.client}
              </p>

              <p className="text-base sm:text-lg text-[#C4C9D4] leading-relaxed pt-2">
                {project.summary}
              </p>

              {/* Case Study Structured Blocks */}
              <div className="pt-6 space-y-6">
                <div className="rounded-xl bg-[#13161B] border border-white/[0.08] p-5 sm:p-6">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#D9B675] mb-2">
                    01 / PROBLEM &amp; BAĞLAM
                  </div>
                  <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="rounded-xl bg-[#13161B] border border-white/[0.08] p-5 sm:p-6">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#D9B675] mb-2">
                    02 / STRATEJİK YAKLAŞIM
                  </div>
                  <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                    {project.strategy}
                  </p>
                </div>

                <div className="rounded-xl bg-[#13161B] border border-white/[0.08] p-5 sm:p-6">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#D9B675] mb-3">
                    03 / UYGULAMA &amp; ÇIKTILAR
                  </div>
                  <ul className="space-y-2.5">
                    {project.execution.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#E5E7EB]"
                      >
                        <Check className="w-4 h-4 text-[#C49A52] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#C49A52]/[0.09] border border-[#C49A52]/35 p-5 sm:p-6">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#D9B675] mb-2">
                    04 / TİCARİ &amp; MARKA ETKİSİ
                  </div>
                  <p className="text-sm sm:text-base text-[#F4F3EF] leading-relaxed">
                    {project.impact}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#13161B] border border-white/10">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                  className="object-contain p-2"
                />
              </div>

              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#C49A52]/50 bg-[#C49A52]/10 text-sm font-medium text-[#F4F3EF] hover:bg-[#C49A52] hover:text-[#0C0E11] transition-colors"
                >
                  <span>Instagram Reels&apos;i Canlı İzle</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}

              <Link
                href="/#iletisim"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#C49A52] text-[#0C0E11] font-semibold text-sm hover:bg-[#D9B675] transition-colors"
              >
                <span>İşletmeniz İçin Benzer Bir Sistem Kuralım</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#8C94A3] uppercase tracking-wider">
              SIRADAKİ VAKA
            </span>
            <Link
              href={`/projeler/${nextProject.slug}`}
              className="group inline-flex items-center gap-3 font-serif text-2xl sm:text-3xl text-[#F4F3EF] hover:text-[#D9B675] transition-colors"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
