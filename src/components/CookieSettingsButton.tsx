"use client";

import { SlidersHorizontal } from "lucide-react";
import { openCookieSettingsModal } from "@/lib/cookie-consent";

export function CookieSettingsButton({
  variant = "link",
}: {
  variant?: "link" | "button";
}) {
  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={openCookieSettingsModal}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C49A52] hover:bg-[#DFBE82] text-[#0A0C0F] text-sm font-semibold transition-colors cursor-pointer"
      >
        <SlidersHorizontal className="w-4 h-4" />
        <span>Çerez Tercihlerimi Şimdi Güncelle</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openCookieSettingsModal}
      className="hover:text-[#DFBE82] transition-colors cursor-pointer"
    >
      Çerez Tercihleri
    </button>
  );
}
