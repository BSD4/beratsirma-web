"use client";

import Image from "next/image";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import type { CmsContent } from "@/types/cms";

function isExternalOrSvg(src: string): boolean {
  return src.startsWith("http") || src.startsWith("data:") || src.endsWith(".svg");
}

export function ReferencesSection({
  data = DEFAULT_CMS_CONTENT.referencesSection,
}: {
  data?: CmsContent["referencesSection"];
}) {
  const items = data.items;
  const mid = Math.ceil(items.length / 2);
  const rowOne = items.slice(0, mid);
  const rowTwo = items.slice(mid);

  return (
    <section
      id="referanslar"
      className="relative bg-alabaster text-[#111318] py-20 sm:py-28 border-t border-[#E2DFD5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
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

          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-sm text-[#4F5663] max-w-md lg:text-right leading-relaxed">
              {data.subheading}
            </p>
          </div>
        </div>
      </div>

      {items.length >= 4 ? (
        <div className="marquee-wrapper marquee-mask space-y-4 py-2">
          <div className="animate-marquee-left gap-4">
            {[...rowOne, ...rowOne].map((ref, idx) => (
              <div
                key={`r1-${ref.name}-${idx}`}
                title={ref.name}
                className="shrink-0 w-44 sm:w-52 h-22 sm:h-24 rounded-2xl bg-white border border-[#E4E1D8] hover:border-[#C49A52] px-6 py-4 flex items-center justify-center shadow-[0_6px_18px_rgba(12,14,17,0.03)] hover:shadow-[0_12px_28px_rgba(196,154,82,0.14)] transition-all"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={ref.logo}
                    alt={`${ref.name} logosu`}
                    fill
                    unoptimized={isExternalOrSvg(ref.logo)}
                    sizes="208px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>

          {rowTwo.length > 0 && (
            <div className="animate-marquee-right gap-4">
              {[...rowTwo, ...rowTwo].map((ref, idx) => (
                <div
                  key={`r2-${ref.name}-${idx}`}
                  title={ref.name}
                  className="shrink-0 w-44 sm:w-52 h-22 sm:h-24 rounded-2xl bg-white border border-[#E4E1D8] hover:border-[#C49A52] px-6 py-4 flex items-center justify-center shadow-[0_6px_18px_rgba(12,14,17,0.03)] hover:shadow-[0_12px_28px_rgba(196,154,82,0.14)] transition-all"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={ref.logo}
                      alt={`${ref.name} logosu`}
                      fill
                      unoptimized={isExternalOrSvg(ref.logo)}
                      sizes="208px"
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 sm:gap-4">
            {items.map((ref, idx) => (
              <div
                key={`${ref.name}-${idx}`}
                title={ref.name}
                className="h-20 sm:h-24 rounded-xl bg-white border border-[#E4E1D8] hover:border-[#C49A52] px-4 py-3 flex items-center justify-center shadow-sm transition-all"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={ref.logo}
                    alt={`${ref.name} logosu`}
                    fill
                    unoptimized={isExternalOrSvg(ref.logo)}
                    sizes="180px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
