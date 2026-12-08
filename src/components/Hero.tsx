"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Clapperboard,
  Globe,
  Megaphone,
  PenTool,
  Search,
} from "lucide-react";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import type { CmsContent } from "@/types/cms";
import { SpotlightCard } from "@/components/SpotlightCard";

const SERVICE_ICONS = [
  Megaphone,
  Search,
  Clapperboard,
  PenTool,
  Globe,
  BarChart3,
];

function isExternalOrData(src: string): boolean {
  return src.startsWith("http") || src.startsWith("data:") || src.endsWith(".svg");
}

export function Hero({
  hero = DEFAULT_CMS_CONTENT.hero,
  roleBadge = DEFAULT_CMS_CONTENT.site.roleBadge,
}: {
  hero?: CmsContent["hero"];
  roleBadge?: string;
}) {
  const services = hero.previewServices.length > 0
    ? hero.previewServices
    : DEFAULT_CMS_CONTENT.hero.previewServices;

  const [activeCode, setActiveCode] = useState(services[0]?.code || "01");
  const activeService =
    services.find((s) => s.code === activeCode) ?? services[0];

  return (
    <section className="relative overflow-hidden bg-obsidian bg-arch-grid pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 bronze-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-60" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Sculpted Editorial Display */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#C49A52]/35 bg-[#C49A52]/[0.08] backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#C49A52] animate-pulse" />
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] text-[#E2C285] uppercase">
                {roleBadge}
              </span>
            </motion.div>

            <h1 className="text-[2.15rem] sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.03em] leading-[1.09] text-[#F4F3EF]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {hero.line1}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {hero.line2}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block font-serif italic font-medium text-[#DFBE82] text-[1.16em] leading-[1.06] pt-1"
                >
                  {hero.line3Italic}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="text-base sm:text-[17px] text-[#C4C9D4] leading-relaxed max-w-xl"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link
                href="/#iletisim"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-sm sm:text-[15px] hover:bg-[#DFBE82] hover:scale-[1.02] active:scale-[0.99] transition-all shadow-[0_12px_36px_rgba(196,154,82,0.28)]"
              >
                <span>{hero.primaryCta}</span>
                <span className="w-6 h-6 rounded-full bg-[#0A0C0F]/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                href="/#calismalar"
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 bg-white/[0.03] text-[#F4F3EF] hover:border-[#C49A52]/60 hover:bg-white/[0.07] font-medium text-sm sm:text-[15px] transition-all"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#DFBE82] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="pt-6 border-t border-white/[0.08] grid grid-cols-3 gap-4 max-w-lg"
            >
              {hero.stats.map((stat, idx) => (
                <div
                  key={`${stat.label}-${idx}`}
                  className={idx > 0 ? "border-l border-white/10 pl-4" : ""}
                >
                  <div className="font-serif text-3xl sm:text-4xl text-[#DFBE82] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#9CA3AF] mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Interactive Live Preview Deck */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="rounded-3xl bg-[#12151B]/95 border border-white/[0.1] p-4 sm:p-5 shadow-[0_30px_80px_rgba(0,0,0,0.55)] overflow-hidden">
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#0A0C0F] border border-white/[0.08] mb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.code}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeService.image}
                      alt={activeService.title}
                      fill
                      priority
                      unoptimized={isExternalOrData(activeService.image)}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C0F] via-[#0A0C0F]/35 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full bg-[#0A0C0F]/80 backdrop-blur-md border border-[#C49A52]/40 text-[#DFBE82]">
                    {activeService.tag}
                  </span>
                  <a
                    href={activeService.anchor}
                    className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[#F4F3EF] hover:bg-[#C49A52] hover:text-[#0A0C0F] transition-colors"
                  >
                    <span>Detaya Git</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>

                <div className="absolute bottom-3 left-3.5 right-3.5 z-10">
                  <div className="text-sm sm:text-base font-semibold text-[#F4F3EF]">
                    {activeService.title}
                  </div>
                  <p className="text-xs text-[#D1D5DB] mt-0.5 line-clamp-1">
                    {activeService.caption}
                  </p>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {services.map((item, idx) => {
                  const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                  const isActive = item.code === activeService.code;
                  return (
                    <a
                      key={item.code}
                      href={item.anchor}
                      onMouseEnter={() => setActiveCode(item.code)}
                      onFocus={() => setActiveCode(item.code)}
                      className={`group rounded-xl px-3.5 py-2.5 border flex items-center justify-between gap-2.5 transition-all duration-200 ${
                        isActive
                          ? "bg-[#C49A52]/14 border-[#C49A52]/70 text-[#F4F3EF]"
                          : "bg-[#0A0C0F]/75 border-white/[0.06] text-[#B4BAC6] hover:border-white/20 hover:text-[#F4F3EF]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive ? "text-[#DFBE82]" : "text-[#7A8291]"
                          }`}
                        />
                        <span className="text-xs sm:text-[13px] font-medium truncate">
                          {item.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 shrink-0 transition-all ${
                          isActive
                            ? "text-[#DFBE82] translate-x-0.5 -translate-y-0.5"
                            : "text-[#5A6270]"
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Bottom Infinite Kinetic Marquee Ribbon */}
      <div className="marquee-wrapper border-y border-white/[0.08] bg-[#0D1015]/90 py-3.5 overflow-hidden">
        <div className="animate-marquee-left items-center">
          {[...hero.tickerItems, ...hero.tickerItems].map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="inline-flex items-center gap-5 px-5 font-mono text-[11px] sm:text-xs tracking-[0.18em] text-[#B4BAC6] whitespace-nowrap"
            >
              <span>{label}</span>
              <span className="text-[#C49A52] text-[9px]">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
