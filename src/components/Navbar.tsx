"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Mail, Phone, MessageCircle } from "lucide-react";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import type { CmsContent } from "@/types/cms";

export function Navbar({ site = DEFAULT_CMS_CONTENT.site }: { site?: CmsContent["site"] }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sectionIds = ["cozumler", "hizmetler", "referanslar", "calismalar", "hakkimda", "iletisim"];
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = `/#${id}`;
            break;
          }
        }
      }
      setActiveHash(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0A0C0F]/90 backdrop-blur-md border-b border-white/[0.08] py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#946B24] via-[#C49A52] to-[#DFBE82] origin-left z-50"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="text-lg sm:text-xl font-semibold tracking-tight text-[#F4F3EF] flex items-center group"
          >
            <span>{site.name}</span>
            <span className="text-[#C49A52] transition-transform duration-300 group-hover:scale-125">
              {site.brandDot}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Ana gezinme">
            {site.navLinks.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <Link
                  key={`${link.href}-${link.label}`}
                  href={link.href}
                  className={`relative text-sm transition-colors duration-200 ${
                    isActive
                      ? "text-[#F4F3EF] font-medium"
                      : "text-[#A7AEBA] hover:text-[#F4F3EF]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#C49A52]"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ile iletişim"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500 hover:text-[#0A0C0F] hover:border-emerald-500 transition-all duration-200"
            >
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <Link
              href="/#iletisim"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#F4F3EF] text-[#0A0C0F] hover:bg-[#DFBE82] transition-colors duration-200 border border-[#C49A52]/40"
            >
              <span>Görüşme Planla</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Menüyü aç"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-[#F4F3EF] hover:border-[#C49A52]/60 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[60] bg-[#0A0C0F] flex flex-col justify-between px-6 py-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="text-xl font-semibold text-[#F4F3EF]"
              >
                {site.name}
                <span className="text-[#C49A52]">{site.brandDot}</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Menüyü kapat"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#F4F3EF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto py-8">
              {site.navLinks.map((link, idx) => (
                <motion.div
                  key={`${link.href}-${idx}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.25 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline gap-4 group"
                  >
                    <span className="font-mono text-xs text-[#C49A52]">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-3xl text-[#F4F3EF] group-hover:text-[#DFBE82] transition-colors">
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-5 space-y-3">
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg bg-emerald-500 text-[#0A0C0F] font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp ile Hemen Yaz</span>
              </a>
              <Link
                href="/#iletisim"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg bg-[#C49A52] text-[#0A0C0F] font-semibold text-sm"
              >
                <span>Ücretsiz Ön Görüşme Planla</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A7AEBA]">
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-[#F4F3EF]">
                  <Mail className="w-3.5 h-3.5 text-[#C49A52]" />
                  {site.email}
                </a>
                <a href={`tel:${site.phoneRaw}`} className="inline-flex items-center gap-1.5 hover:text-[#F4F3EF]">
                  <Phone className="w-3.5 h-3.5 text-[#C49A52]" />
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
