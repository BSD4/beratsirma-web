"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Minus, Plus, Sparkles } from "lucide-react";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import type { CmsContent } from "@/types/cms";

function isExternalOrData(src: string): boolean {
  return src.startsWith("http") || src.startsWith("data:") || src.endsWith(".svg");
}

export function PillarsSection({
  data = DEFAULT_CMS_CONTENT.servicesSection,
}: {
  data?: CmsContent["servicesSection"];
}) {
  const [openIds, setOpenIds] = useState<string[]>(
    data.items[0] ? [data.items[0].id] : []
  );

  const allOpen = data.items.length > 0 && openIds.length === data.items.length;

  const toggleRow = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setOpenIds(
      allOpen
        ? data.items[0]
          ? [data.items[0].id]
          : []
        : data.items.map((s) => s.id)
    );
  };

  const handleSelectForContact = (topic: string) => {
    window.dispatchEvent(new CustomEvent("select-contact-topic", { detail: topic }));
    document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hizmetler"
      className="relative bg-obsidian text-[#F4F3EF] py-20 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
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

          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-sm text-[#A7AEBA] max-w-md lg:text-right leading-relaxed">
              {data.subheading}
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="self-start sm:self-end inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#C49A52] text-xs font-mono uppercase tracking-wider text-[#DFBE82] transition-colors cursor-pointer"
            >
              {allOpen ? (
                <>
                  <Minus className="w-3.5 h-3.5" />
                  <span>Detayları Daralt</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tüm Hizmet Detaylarını Aç</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="border-t border-white/12 divide-y divide-white/10">
          {data.items.map((service) => {
            const isOpen = openIds.includes(service.id);
            const visual = service.visual || "/services/sosyal-medya.jpg";

            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleRow(service.id)}
                  aria-expanded={isOpen}
                  className="group w-full py-6 sm:py-8 text-left grid grid-cols-12 gap-4 items-center cursor-pointer"
                >
                  <div className="col-span-2 sm:col-span-1">
                    <span
                      className={`font-serif text-3xl sm:text-5xl leading-none transition-colors duration-300 ${
                        isOpen
                          ? "text-[#DFBE82]"
                          : "text-white/25 group-hover:text-[#C49A52]"
                      }`}
                    >
                      {service.number}
                    </span>
                  </div>

                  <div className="col-span-8 sm:col-span-5 pr-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#C49A52] block mb-1">
                      {service.tag}
                    </span>
                    <h3
                      className={`text-lg sm:text-2xl font-semibold tracking-tight transition-colors ${
                        isOpen
                          ? "text-[#F4F3EF]"
                          : "text-[#E5E7EB] group-hover:text-[#DFBE82]"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="hidden sm:block sm:col-span-5 pr-4">
                    <p className="text-sm text-[#A7AEBA] leading-relaxed line-clamp-2">
                      {service.plainSummary}
                    </p>
                  </div>

                  <div className="col-span-2 sm:col-span-1 flex justify-end">
                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-[#C49A52] border-[#C49A52] text-[#0A0C0F] rotate-180"
                          : "border-white/15 text-[#F4F3EF] group-hover:border-[#C49A52] group-hover:text-[#DFBE82]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 sm:pb-10 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                        <div className="lg:col-span-1 hidden lg:block" />

                        <div className="lg:col-span-7 space-y-5">
                          <p className="sm:hidden text-sm text-[#C4C9D4] leading-relaxed">
                            {service.plainSummary}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {service.items.map((sub, sIdx) => (
                              <div
                                key={`${sub.name}-${sIdx}`}
                                className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-4 space-y-1.5"
                              >
                                <div className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#C49A52] shrink-0 mt-0.5" />
                                  <span className="text-sm font-semibold text-[#F4F3EF]">
                                    {sub.name}
                                  </span>
                                </div>
                                <p className="text-xs text-[#A7AEBA] leading-relaxed pl-6">
                                  {sub.desc}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="rounded-2xl bg-[#C49A52]/[0.09] border border-[#C49A52]/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-start gap-3">
                              <Sparkles className="w-4 h-4 text-[#DFBE82] shrink-0 mt-0.5" />
                              <p className="text-xs sm:text-sm text-[#F4F3EF] leading-relaxed">
                                <span className="text-[#DFBE82] font-semibold">
                                  Amacı &amp; Faydası:{" "}
                                </span>
                                {service.companyBenefit}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleSelectForContact(service.contactTopic)}
                              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs hover:bg-[#DFBE82] transition-colors cursor-pointer"
                            >
                              <span>Teklif Al</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="lg:col-span-4">
                          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#12151B]">
                            <Image
                              src={visual}
                              alt={service.title}
                              fill
                              unoptimized={isExternalOrData(visual)}
                              sizes="(max-width: 1024px) 100vw, 30vw"
                              className="object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C0F]/80 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-3.5 right-3.5 font-mono text-[10px] uppercase tracking-wider text-[#DFBE82]">
                              {service.tag} · {service.number}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
