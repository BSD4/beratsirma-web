"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Play,
  X,
} from "lucide-react";
import {
  ARCHIVE_CATEGORIES,
  type ArchiveCategory,
  type ArchiveItem,
} from "@/data/portfolio-archive";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import type { CmsContent } from "@/types/cms";
import { SpotlightCard } from "@/components/SpotlightCard";

function isExternalOrData(src: string): boolean {
  return src.startsWith("http") || src.startsWith("data:") || src.endsWith(".svg");
}

export function ProjectsSection({
  data = DEFAULT_CMS_CONTENT.portfolioSection,
  showAll = false,
}: {
  data?: CmsContent["portfolioSection"];
  showAll?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>("Tümü");
  const [activeModal, setActiveModal] = useState<ArchiveItem | null>(null);

  const archiveItems = data.items;

  const filtered =
    activeCategory === "Tümü"
      ? archiveItems
      : archiveItems.filter((item) => item.category === activeCategory);

  const featured = archiveItems.filter((i) => i.featuredOnHome);
  const displayed = showAll
    ? filtered
    : activeCategory === "Tümü"
      ? (featured.length > 0 ? featured : archiveItems).slice(0, 11)
      : filtered.slice(0, 11);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const idx = displayed.findIndex((i) => i.id === activeModal.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % displayed.length
            : (idx - 1 + displayed.length) % displayed.length;
        setActiveModal(displayed[nextIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModal, displayed]);

  const navigateModal = (dir: 1 | -1) => {
    if (!activeModal) return;
    const idx = displayed.findIndex((i) => i.id === activeModal.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + displayed.length) % displayed.length;
    setActiveModal(displayed[nextIdx]);
  };

  return (
    <section
      id="calismalar"
      className="relative bg-[#0B0D11] text-[#F4F3EF] py-20 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#DFBE82] uppercase mb-3">
              <span className="w-6 h-[1px] bg-[#C49A52]" />
              <span>{data.eyebrow}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#F4F3EF]">
              {data.headingPrefix}
              <span className="font-serif italic font-medium text-[#DFBE82] text-[1.12em]">
                {data.headingItalic}
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A7AEBA] max-w-md leading-relaxed">
            {data.subheading}
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-9">
          {ARCHIVE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            const count =
              cat === "Tümü"
                ? archiveItems.length
                : archiveItems.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  active
                    ? "text-[#0A0C0F] border-[#C49A52]"
                    : "bg-[#12151B] text-[#C4C9D4] border-white/10 hover:border-[#C49A52]/50 hover:text-[#F4F3EF]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-pill-bg"
                    className="absolute inset-0 rounded-full bg-[#C49A52]"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span
                  className={`relative z-10 font-mono text-[11px] ${
                    active ? "text-[#0A0C0F]/75" : "text-[#7A8291]"
                  }`}
                >
                  {count < 10 ? `0${count}` : count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayed.map((item, idx) => {
              const isFeaturedWide = idx === 0 && displayed.length >= 3;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className={isFeaturedWide ? "sm:col-span-2 lg:col-span-2" : ""}
                >
                  <SpotlightCard className="group h-full rounded-3xl bg-[#12151B] border border-white/[0.08] hover:border-[#C49A52]/60 overflow-hidden flex flex-col justify-between transition-colors">
                    <div className="relative z-10 flex-1 flex flex-col">
                      <button
                        type="button"
                        onClick={() => setActiveModal(item)}
                        className={`relative w-full overflow-hidden bg-[#080A0D] block cursor-pointer ${
                          isFeaturedWide
                            ? "aspect-[16/9] lg:aspect-[21/10]"
                            : "aspect-[16/10]"
                        }`}
                      >
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={`${item.title} — ${item.client}`}
                            fill
                            unoptimized={isExternalOrData(item.image)}
                            sizes={
                              isFeaturedWide
                                ? "(max-width: 1024px) 100vw, 66vw"
                                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            }
                            className={`${
                              item.fit === "contain"
                                ? "object-contain p-3"
                                : "object-cover object-center"
                            } transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                          />
                        ) : item.videoUrl ? (
                          <video
                            src={`${item.videoUrl}#t=0.5`}
                            preload="metadata"
                            muted
                            playsInline
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        ) : null}

                        {item.type === "video" ? (
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                            <div className="w-14 h-14 rounded-full bg-[#C49A52] text-[#0A0C0F] flex items-center justify-center shadow-[0_12px_36px_rgba(0,0,0,0.55)] group-hover:scale-110 transition-transform duration-300">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </div>
                          </div>
                        ) : (
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                            <span className="opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0C0F]/90 backdrop-blur-md border border-[#C49A52]/60 text-xs font-medium text-[#DFBE82]">
                              {item.type === "pdf" ? (
                                <>
                                  <FileText className="w-3.5 h-3.5" />
                                  <span>Kataloğu Aç</span>
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Büyük Görüntüle</span>
                                </>
                              )}
                            </span>
                          </div>
                        )}
                      </button>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#DFBE82] truncate">
                              {item.category}
                            </span>
                            <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-full bg-white/[0.05] text-[#B4BAC6] shrink-0">
                              {item.type === "video"
                                ? "VİDEO"
                                : item.type === "pdf"
                                  ? "PDF"
                                  : "GÖRSEL"}
                            </span>
                          </div>
                          <h3
                            className={`font-semibold text-[#F4F3EF] leading-snug group-hover:text-[#DFBE82] transition-colors ${
                              isFeaturedWide ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#8C94A3] mt-1">{item.client}</p>
                        </div>

                        <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveModal(item)}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#DFBE82] hover:text-[#F4F3EF] transition-colors cursor-pointer"
                          >
                            {item.type === "video" ? (
                              <>
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Videoyu Oynat</span>
                              </>
                            ) : item.type === "pdf" ? (
                              <>
                                <FileText className="w-3.5 h-3.5" />
                                <span>PDF İncele</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Detaylı Gör</span>
                              </>
                            )}
                          </button>

                          {item.caseSlug && (
                            <Link
                              href={`/projeler/${item.caseSlug}`}
                              className="inline-flex items-center gap-1 text-xs text-[#A7AEBA] hover:text-[#F4F3EF]"
                            >
                              <span>Vaka</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          )}

                          {item.pdfUrl && (
                            <a
                              href={item.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[#A7AEBA] hover:text-[#F4F3EF]"
                            >
                              <span>PDF İndir</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {(activeCategory === "Tümü" || activeCategory === "Video & Reels") &&
          data.reelsLinks.length > 0 && (
            <div className="mt-10 rounded-3xl bg-[#12151B] border border-white/[0.08] p-5 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#DFBE82]">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>INSTAGRAM REELS SEÇKİSİ</span>
                </div>
                <span className="text-xs text-[#8C94A3]">
                  Instagram üzerinde doğrudan izlenebilir kısa video prodüksiyonları
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {data.reelsLinks.map((reel, idx) => (
                  <a
                    key={`${reel.url}-${idx}`}
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl bg-[#0A0C0F] border border-white/[0.08] hover:border-[#C49A52]/60 p-4 flex items-center justify-between gap-3 transition-all hover:-translate-y-0.5"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-[#C49A52] block">
                        REEL 0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#F4F3EF] group-hover:text-[#DFBE82] transition-colors block truncate mt-0.5">
                        {reel.title}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#A7AEBA] group-hover:text-[#DFBE82] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

        {!showAll && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/projeler"
              className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-sm hover:bg-[#DFBE82] hover:scale-[1.02] transition-all shadow-[0_12px_36px_rgba(196,154,82,0.24)]"
            >
              <span>Tüm Portfolyo Arşivini Gör</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-[70] bg-black/88 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[92vh] overflow-y-auto rounded-3xl bg-[#12151B] border border-white/15 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
            >
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4 bg-[#0B0D11]">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[#DFBE82] block">
                    {activeModal.category} · {activeModal.client}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-[#F4F3EF] truncate">
                    {activeModal.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigateModal(-1)}
                    aria-label="Önceki çalışma"
                    className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F4F3EF] hover:border-[#C49A52] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModal(1)}
                    aria-label="Sonraki çalışma"
                    className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F4F3EF] hover:border-[#C49A52] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Kapat"
                    className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F4F3EF] hover:border-[#C49A52] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {activeModal.type === "video" && activeModal.videoUrl ? (
                <div className="relative w-full bg-black flex items-center justify-center">
                  <video
                    key={activeModal.videoUrl}
                    src={activeModal.videoUrl}
                    poster={activeModal.image || undefined}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-h-[75vh] object-contain bg-black"
                  />
                </div>
              ) : activeModal.type === "video" && activeModal.youtubeId ? (
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${activeModal.youtubeId}?autoplay=1&rel=0`}
                    title={activeModal.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="relative w-full h-[55vh] sm:h-[68vh] bg-[#080A0D]">
                  <Image
                    src={activeModal.image}
                    alt={activeModal.title}
                    fill
                    unoptimized={isExternalOrData(activeModal.image)}
                    sizes="95vw"
                    className="object-contain p-3 sm:p-5"
                  />
                </div>
              )}

              <div className="px-5 py-4 border-t border-white/10 bg-[#0B0D11] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {activeModal.youtubeId && (
                    <a
                      href={`https://www.youtube.com/watch?v=${activeModal.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-xs sm:text-sm text-[#F4F3EF] hover:border-[#C49A52]"
                    >
                      <span>YouTube&apos;da Aç</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {activeModal.pdfUrl && (
                    <a
                      href={activeModal.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs sm:text-sm hover:bg-[#DFBE82]"
                    >
                      <FileText className="w-4 h-4" />
                      <span>PDF Kataloğu Aç</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {activeModal.caseSlug && (
                    <Link
                      href={`/projeler/${activeModal.caseSlug}`}
                      onClick={() => setActiveModal(null)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs sm:text-sm hover:bg-[#DFBE82]"
                    >
                      <span>Detaylı Vaka Sayfası</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>

                <Link
                  href="/#iletisim"
                  onClick={() => setActiveModal(null)}
                  className="text-xs sm:text-sm font-medium text-[#DFBE82] hover:text-[#F4F3EF]"
                >
                  Benzer bir çalışma için teklif alın →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
