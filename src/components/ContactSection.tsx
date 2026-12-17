"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import { trackAnalyticsEvent } from "@/lib/cookie-consent";
import type { CmsContent } from "@/types/cms";

interface UtmInfo {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  referrer?: string;
}

export function ContactSection({
  contact = DEFAULT_CMS_CONTENT.contact,
  site = DEFAULT_CMS_CONTENT.site,
}: {
  contact?: CmsContent["contact"];
  site?: CmsContent["site"];
}) {
  const topics =
    site.contactTopics.length > 0
      ? site.contactTopics
      : DEFAULT_CMS_CONTENT.site.contactTopics;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [utm, setUtm] = useState<UtmInfo>({});

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUtm({
      utm_source: params.get("utm_source") || undefined,
      utm_medium: params.get("utm_medium") || undefined,
      utm_campaign: params.get("utm_campaign") || undefined,
      utm_content: params.get("utm_content") || undefined,
      referrer: document.referrer || undefined,
    });

    const onSelectTopic = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) {
        const matched = topics.find((t) =>
          t.toLowerCase().includes(custom.detail.toLowerCase().split(" ")[0])
        );
        setTopic(matched || custom.detail);
      }
    };

    window.addEventListener("select-contact-topic", onSelectTopic);
    return () => window.removeEventListener("select-contact-topic", onSelectTopic);
  }, [topics]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Lütfen adınız, e-posta adresiniz ve kısa mesajınızı doldurun.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          topic,
          message: message.trim(),
          website: honeypot,
          utm,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Mesaj gönderilirken bir hata oluştu.");
      }

      setStatus("success");
      trackAnalyticsEvent("generate_lead", {
        event_category: "contact_form",
        topic,
        utm_source: utm.utm_source,
        utm_campaign: utm.utm_campaign,
      });
      setFeedback(
        data.message ||
          "Mesajınız başarıyla ulaştı. En geç 24 saat içinde bizzat dönüş yapacağım."
      );
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Bağlantı hatası oluştu. Doğrudan e-posta veya WhatsApp üzerinden ulaşabilirsiniz."
      );
    }
  };

  return (
    <section
      id="iletisim"
      className="relative bg-obsidian bg-arch-grid text-[#F4F3EF] py-20 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-[#DFBE82] uppercase mb-3">
                <span className="w-5 h-[1px] bg-[#C49A52]" />
                <span>{contact.eyebrow}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[#F4F3EF]">
                {contact.headingPrefix}
                <span className="font-serif italic font-medium text-[#DFBE82] text-[1.12em]">
                  {contact.headingItalic}
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#C4C9D4] leading-relaxed">
                {contact.subheading}
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-[#13161B] border border-white/[0.09] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#C49A52]/12 border border-[#C49A52]/30 flex items-center justify-center text-[#DFBE82] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#8C94A3]">
                      E-POSTA
                    </div>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-sm font-medium text-[#F4F3EF] hover:text-[#DFBE82] transition-colors truncate block"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/[0.05] border border-white/10 text-xs text-[#D1D5DB] hover:border-[#C49A52] hover:text-[#F4F3EF] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#DFBE82]" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${site.phoneRaw}`}
                className="rounded-xl bg-[#13161B] border border-white/[0.09] hover:border-[#C49A52]/50 p-4 flex items-center gap-3.5 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#C49A52]/12 border border-[#C49A52]/30 flex items-center justify-center text-[#DFBE82] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#8C94A3]">
                    TELEFON
                  </div>
                  <div className="text-sm font-medium text-[#F4F3EF]">
                    {site.phoneDisplay}
                  </div>
                </div>
              </a>

              {(site.instagramUrl || DEFAULT_CMS_CONTENT.site.instagramUrl) && (
                <a
                  href={site.instagramUrl || DEFAULT_CMS_CONTENT.site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackAnalyticsEvent("instagram_click", {
                      event_category: "social",
                      location: "contact_section",
                    })
                  }
                  className="rounded-xl bg-[#13161B] border border-white/[0.09] hover:border-[#C49A52]/50 p-4 flex items-center justify-between gap-3 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#C49A52]/12 border border-[#C49A52]/30 flex items-center justify-center text-[#DFBE82] shrink-0">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#8C94A3]">
                        INSTAGRAM
                      </div>
                      <div className="text-sm font-medium text-[#F4F3EF] group-hover:text-[#DFBE82] transition-colors truncate">
                        {site.instagramHandle ||
                          DEFAULT_CMS_CONTENT.site.instagramHandle ||
                          "@beratsirma.com.tr"}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C94A3] group-hover:text-[#DFBE82] shrink-0 transition-colors" />
                </a>
              )}

              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackAnalyticsEvent("whatsapp_click", {
                    event_category: "contact",
                    location: "contact_section",
                  })
                }
                className="rounded-xl bg-[#C49A52]/10 border border-[#C49A52]/35 hover:bg-[#C49A52]/18 p-4 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#C49A52] flex items-center justify-center text-[#0A0C0F] shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#F4F3EF]">
                      {contact.whatsappTitle}
                    </div>
                    <div className="text-xs text-[#C4C9D4]">
                      {contact.whatsappSubtitle}
                    </div>
                  </div>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-[#8C94A3]">
              <ShieldCheck className="w-4 h-4 text-[#C49A52] shrink-0" />
              <span>{contact.privacyNote}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#12151B] border border-white/[0.1] p-6 sm:p-8 space-y-5 shadow-[0_24px_70px_rgba(0,0,0,0.4)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#F4F3EF]">
                    {contact.formTitle}
                  </h3>
                  <p className="text-xs text-[#8C94A3] mt-0.5">
                    {contact.formSubtitle}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#C49A52]/15 text-[#DFBE82] border border-[#C49A52]/30">
                  {contact.badgeText}
                </span>
              </div>

              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#A7AEBA] mb-2.5">
                  İLGİLENDİĞİNİZ KONU
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => {
                    const active = topic === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${
                          active
                            ? "bg-[#C49A52] text-[#0A0C0F] border-[#C49A52] font-medium"
                            : "bg-[#0A0C0F] text-[#B4BAC6] border-white/10 hover:border-white/25 hover:text-[#F4F3EF]"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-[#B4BAC6] mb-1.5">
                    Adınız Soyadınız *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Örn. Ahmet Yılmaz"
                    className="w-full rounded-xl bg-[#0A0C0F] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-company" className="block text-xs text-[#B4BAC6] mb-1.5">
                    Firma / Marka Adı
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Örn. Yılmaz Makine A.Ş."
                    className="w-full rounded-xl bg-[#0A0C0F] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs text-[#B4BAC6] mb-1.5">
                    E-posta Adresiniz *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ad@firmaniz.com"
                    className="w-full rounded-xl bg-[#0A0C0F] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs text-[#B4BAC6] mb-1.5">
                    Telefon (Opsiyonel)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="w-full rounded-xl bg-[#0A0C0F] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs text-[#B4BAC6] mb-1.5">
                  İşletmeniz ve Hedefiniz Hakkında Kısa Not *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hangi alanda destek aradığınızı birkaç cümleyle yazabilirsiniz..."
                  className="w-full rounded-xl bg-[#0A0C0F] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors resize-none"
                />
              </div>

              {status === "success" && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 text-xs sm:text-sm text-emerald-300 flex items-start gap-2.5">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-3.5 text-xs sm:text-sm text-red-300 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-sm hover:bg-[#DFBE82] disabled:opacity-60 transition-all cursor-pointer"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Gönderiliyor...</span>
                  </>
                ) : (
                  <>
                    <span>Mesajı Gönder</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-[11px] text-[#7A8291] text-center leading-relaxed">
                Mesajı göndererek{" "}
                <Link
                  href="/kvkk"
                  className="text-[#DFBE82] underline underline-offset-2 hover:text-[#F4F3EF]"
                >
                  KVKK Aydınlatma Metni
                </Link>{" "}
                ve{" "}
                <Link
                  href="/cerez-politikasi"
                  className="text-[#DFBE82] underline underline-offset-2 hover:text-[#F4F3EF]"
                >
                  Çerez Politikası
                </Link>{" "}
                hakkında bilgilendirildiğinizi onaylarsınız.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
