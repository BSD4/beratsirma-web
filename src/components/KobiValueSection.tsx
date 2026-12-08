"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import type { CmsContent } from "@/types/cms";

export function KobiValueSection({
  data = DEFAULT_CMS_CONTENT.problems,
}: {
  data?: CmsContent["problems"];
}) {
  return (
    <section
      id="cozumler"
      className="relative bg-alabaster text-[#111318] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#946B24] uppercase mb-3">
                <span className="w-6 h-[1px] bg-[#946B24]" />
                <span>{data.eyebrow}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#111318]">
                {data.headingPrefix}
                <span className="font-serif italic font-medium text-[#946B24] text-[1.12em]">
                  {data.headingItalic}
                </span>
                {data.headingSuffix}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4F5663] leading-relaxed">
                {data.subheading}
              </p>
            </div>

            <div className="rounded-2xl bg-[#111318] text-[#F4F3EF] p-6 border border-[#C49A52]/35 space-y-4 shadow-[0_18px_45px_rgba(12,14,17,0.14)]">
              <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#DFBE82]">
                {data.ctaEyebrow}
              </div>
              <p className="text-sm text-[#D1D5DB] leading-relaxed">
                {data.ctaText}
              </p>
              <a
                href="#iletisim"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-sm hover:bg-[#DFBE82] transition-colors"
              >
                <span>{data.ctaButton}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Stacking Cards */}
          <div className="lg:col-span-7 space-y-6">
            {data.items.map((item, idx) => {
              const topOffsets = ["lg:top-28", "lg:top-36", "lg:top-44", "lg:top-52"];
              return (
                <motion.div
                  key={`${item.code}-${idx}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4 }}
                  className={`lg:sticky ${topOffsets[idx % topOffsets.length]} rounded-3xl bg-white border border-[#E2DFD5] shadow-[0_24px_60px_rgba(12,14,17,0.08)] overflow-hidden`}
                >
                  <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-[#EFECE4] bg-[#FAF9F5] flex items-start justify-between gap-4">
                    <div className="space-y-2.5 max-w-xl">
                      <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9A3412]">
                        <XCircle className="w-4 h-4" />
                        <span>YAYGIN SORUN</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#111318] leading-snug">
                        {item.problemTitle}
                      </h3>
                      <p className="text-sm text-[#525A67] leading-relaxed">
                        {item.problemDesc}
                      </p>
                    </div>
                    <span className="font-serif text-5xl sm:text-6xl text-[#E5DFD2] leading-none select-none shrink-0">
                      {item.code}
                    </span>
                  </div>

                  <div className="px-6 sm:px-8 py-6 sm:py-7 bg-white">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#946B24] mb-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#946B24]" />
                      <span>BİZİM ÇÖZÜMÜMÜZ</span>
                    </div>
                    <h4 className="text-lg sm:text-2xl font-semibold text-[#111318] tracking-tight leading-snug">
                      {item.solutionTitle}
                    </h4>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-[#3F4652] leading-relaxed">
                      {item.solutionDesc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
