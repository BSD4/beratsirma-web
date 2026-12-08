"use client";

import { motion } from "framer-motion";
import { GraduationCap, Layers, ShieldCheck, TrendingUp } from "lucide-react";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import type { CmsContent } from "@/types/cms";

const ICONS = [GraduationCap, Layers, TrendingUp, ShieldCheck];

export function AboutSection({
  data = DEFAULT_CMS_CONTENT.about,
}: {
  data?: CmsContent["about"];
}) {
  return (
    <section
      id="hakkimda"
      className="relative bg-white text-[#111318] py-20 sm:py-28 border-t border-[#E2DFD5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-6 space-y-6"
          >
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
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#3F4652] leading-relaxed">
              {data.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {data.credentials.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={`${item.code}-${idx}`}
                  className="group rounded-3xl bg-[#F5F4EF] border border-[#E2DFD5] hover:border-[#C49A52] hover:bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(12,14,17,0.06)]"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#946B24]/10 group-hover:bg-[#0C0E11] group-hover:text-[#DFBE82] flex items-center justify-center text-[#946B24] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-serif text-2xl text-[#D0C8B6]">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4F5663] mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
