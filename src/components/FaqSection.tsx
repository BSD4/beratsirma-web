"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SEO_FAQS } from "@/data/seo";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="sss"
      className="relative bg-obsidian text-[#F4F3EF] py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#DFBE82] uppercase mb-3">
              <span className="w-6 h-[1px] bg-[#C49A52]" />
              <span>SIKÇA SORULAN SORULAR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.1]">
              Süreç ve hizmetler hakkında{" "}
              <span className="font-serif italic font-medium text-[#DFBE82] text-[1.12em]">
                merak edilenler.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
            Sosyal medya yönetimi, Instagram ve Google reklamları, SEO, ürün çekimi, tanıtım
            filmi, katalog, web sitesi ve yapay zekâ otomasyonu hakkında en sık sorulanlar.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {SEO_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-medium text-[#F4F3EF] group-hover:text-[#DFBE82] transition-colors">
                    {item.question}
                  </span>
                  <span className="shrink-0 w-8 h-8 rounded-full border border-white/15 group-hover:border-[#C49A52] flex items-center justify-center text-[#DFBE82] transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-10 text-sm sm:text-base text-[#B4BCC9] leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
