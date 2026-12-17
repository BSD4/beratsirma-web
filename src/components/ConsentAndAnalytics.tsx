"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  CONSENT_UPDATED_EVENT,
  OPEN_COOKIE_SETTINGS_EVENT,
  readStoredConsent,
  saveStoredConsent,
  type CookiePreferences,
} from "@/lib/cookie-consent";
import { SEO_CONFIG } from "@/data/seo";

const GA_SCRIPT_DOM_ID = "bs-ga4-script";
const META_SCRIPT_DOM_ID = "bs-meta-pixel-script";

function ensureGtagStub() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // Google gtag.js strictly requires native `arguments` objects inside dataLayer (not plain Arrays)
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

function initDefaultConsent() {
  if (typeof window === "undefined") return;
  ensureGtagStub();
  const win = window as unknown as Record<string, boolean>;
  if (!win.__bsConsentDefaultSet) {
    window.gtag?.("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      functionality_storage: "granted",
      security_storage: "granted",
      wait_for_update: 500,
    });
    win.__bsConsentDefaultSet = true;
  }
}

function updateGoogleConsent(prefs: { analytics: boolean; marketing: boolean }) {
  if (typeof window === "undefined") return;
  ensureGtagStub();
  window.gtag?.("consent", "update", {
    analytics_storage: prefs.analytics ? "granted" : "denied",
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing ? "granted" : "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  });
}

function loadGa4Script(gaId: string, prefs: { analytics: boolean; marketing: boolean }) {
  if (typeof window === "undefined" || !gaId || !prefs.analytics) return;
  initDefaultConsent();
  updateGoogleConsent(prefs);

  const win = window as unknown as Record<string, boolean>;
  if (!win.__bsGaConfigured) {
    window.gtag?.("js", new Date());
    window.gtag?.("config", gaId, {
      anonymize_ip: true,
      page_path: window.location.pathname + window.location.search,
    });
    win.__bsGaConfigured = true;
  }

  if (!document.getElementById(GA_SCRIPT_DOM_ID)) {
    const script = document.createElement("script");
    script.id = GA_SCRIPT_DOM_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }
}

function loadMetaPixel(pixelId: string) {
  if (typeof window === "undefined" || !pixelId) return;
  if (document.getElementById(META_SCRIPT_DOM_ID)) return;

  const script = document.createElement("script");
  script.id = META_SCRIPT_DOM_ID;
  script.innerHTML = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${pixelId.replace(/'/g, "")}');
    fbq('track', 'PageView');
  `;
  document.head.appendChild(script);
}

export function ConsentAndAnalytics({
  gaId: gaIdProp,
  metaPixelId: metaPixelIdProp,
}: {
  gaId?: string;
  metaPixelId?: string;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/bs");

  const gaId = (gaIdProp || SEO_CONFIG.gaMeasurementId || "").trim();
  const metaPixelId = (
    metaPixelIdProp ||
    process.env.NEXT_PUBLIC_META_PIXEL_ID ||
    ""
  ).trim();

  const [mounted, setMounted] = useState(false);
  const [consent, setConsent] = useState<CookiePreferences | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [draftAnalytics, setDraftAnalytics] = useState(true);
  const [draftMarketing, setDraftMarketing] = useState(false);

  useEffect(() => {
    if (isAdminRoute) return;
    setMounted(true);

    if (gaId) {
      initDefaultConsent();
    }

    const existing = readStoredConsent();
    if (existing) {
      setConsent(existing);
      setDraftAnalytics(existing.analytics);
      setDraftMarketing(existing.marketing);
      if (gaId) {
        updateGoogleConsent(existing);
        if (existing.analytics) {
          loadGa4Script(gaId, existing);
        }
      }
      if (metaPixelId && existing.marketing) {
        loadMetaPixel(metaPixelId);
      }
      setShowBanner(false);
    } else {
      setShowBanner(true);
    }

    const onOpenModal = () => {
      const latest = readStoredConsent();
      setDraftAnalytics(latest ? latest.analytics : true);
      setDraftMarketing(latest ? latest.marketing : false);
      setShowModal(true);
    };

    const onConsentUpdated = (e: Event) => {
      const custom = e as CustomEvent<CookiePreferences>;
      if (custom.detail) {
        setConsent(custom.detail);
        if (gaId) {
          updateGoogleConsent(custom.detail);
          if (custom.detail.analytics) {
            loadGa4Script(gaId, custom.detail);
          }
        }
        if (metaPixelId && custom.detail.marketing) {
          loadMetaPixel(metaPixelId);
        }
      }
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenModal);
    window.addEventListener(CONSENT_UPDATED_EVENT, onConsentUpdated);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenModal);
      window.removeEventListener(CONSENT_UPDATED_EVENT, onConsentUpdated);
    };
  }, [gaId, metaPixelId, isAdminRoute]);

  // Track SPA route transitions when analytics consent is granted
  useEffect(() => {
    if (!gaId || !consent?.analytics || isAdminRoute) return;
    if (typeof window !== "undefined" && document.getElementById(GA_SCRIPT_DOM_ID)) {
      window.gtag?.("config", gaId, {
        anonymize_ip: true,
        page_path: pathname,
      });
    }
  }, [pathname, gaId, consent?.analytics, isAdminRoute]);

  const applyChoice = (analytics: boolean, marketing: boolean) => {
    const saved = saveStoredConsent({ analytics, marketing });
    setConsent(saved);
    setDraftAnalytics(saved.analytics);
    setDraftMarketing(saved.marketing);
    if (gaId) {
      updateGoogleConsent(saved);
      if (saved.analytics) {
        loadGa4Script(gaId, saved);
      }
    }
    if (metaPixelId && saved.marketing) {
      loadMetaPixel(metaPixelId);
    }
    setShowBanner(false);
    setShowModal(false);
  };

  if (isAdminRoute) {
    return null;
  }

  return (
    <>
      {mounted && showBanner && !showModal && (
        <div
          role="dialog"
          aria-label="Çerez tercihleri bildirimi"
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-[430px] z-50 rounded-2xl bg-[#11141A]/95 backdrop-blur-xl border border-white/12 shadow-[0_24px_70px_rgba(0,0,0,0.65)] p-5 text-[#F4F3EF]"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C49A52]/15 border border-[#C49A52]/35 flex items-center justify-center text-[#DFBE82] shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold tracking-tight text-[#F4F3EF]">
                  Çerez Tercihleriniz
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#DFBE82]">
                  KVKK Uyumlu
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#B4BCC9] leading-relaxed">
                Sitemizin güvenli çalışması için zorunlu çerezler; deneyimi ve
                ziyaretçi istatistiklerini geliştirmek için ise onayınızla analiz
                çerezleri kullanıyoruz. Detaylar için{" "}
                <Link
                  href="/cerez-politikasi"
                  className="text-[#DFBE82] underline underline-offset-2 hover:text-[#F4F3EF]"
                >
                  Çerez Politikası
                </Link>{" "}
                ve{" "}
                <Link
                  href="/kvkk"
                  className="text-[#DFBE82] underline underline-offset-2 hover:text-[#F4F3EF]"
                >
                  KVKK Metni
                </Link>
                &apos;ni inceleyebilirsiniz.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyChoice(true, true)}
              className="flex-1 min-w-[130px] px-4 py-2 rounded-full bg-[#C49A52] hover:bg-[#DFBE82] text-[#0A0C0F] text-xs font-semibold transition-colors cursor-pointer"
            >
              Tümünü Kabul Et
            </button>
            <button
              type="button"
              onClick={() => applyChoice(false, false)}
              className="flex-1 min-w-[120px] px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-[#E5E7EB] text-xs font-medium transition-colors cursor-pointer"
            >
              Sadece Zorunlu
            </button>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-[#A7AEBA] hover:text-[#DFBE82] text-xs transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Tercihleri Yönet</span>
            </button>
          </div>
        </div>
      )}

      {mounted && showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Çerez tercihlerini yönet"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="w-full max-w-lg rounded-3xl bg-[#11141A] border border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden text-[#F4F3EF]">
            <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#DFBE82]" />
                <div>
                  <h2 className="text-base font-semibold">Çerez Tercihlerini Yönet</h2>
                  <p className="text-xs text-[#8C94A3]">
                    6698 sayılı KVKK kapsamında tercihlerinizi dilediğiniz zaman değiştirebilirsiniz.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Kapat"
                className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-[#A7AEBA] hover:text-[#F4F3EF] hover:border-white/30 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
              <div className="rounded-2xl bg-[#0A0C0F] border border-white/[0.08] p-4 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[#F4F3EF]">
                      Zorunlu Çerezler
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C49A52]/15 text-[#DFBE82] border border-[#C49A52]/30">
                      Her Zaman Aktif
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#9CA3AF] leading-relaxed">
                    Web sitesinin temel fonksiyonları, güvenlik önlemleri ve çerez tercihlerinizin
                    hatırlanması için gereklidir. Kapatılamaz.
                  </p>
                </div>
                <div className="shrink-0 w-10 h-6 rounded-full bg-[#C49A52]/40 border border-[#C49A52]/60 flex items-center justify-end px-1 opacity-80">
                  <span className="w-4 h-4 rounded-full bg-[#DFBE82]" />
                </div>
              </div>

              <div className="rounded-2xl bg-[#0A0C0F] border border-white/[0.08] p-4 flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-[#F4F3EF]">
                    Analiz &amp; Performans Çerezleri (Google Analytics GA4)
                  </div>
                  <p className="mt-1.5 text-xs text-[#9CA3AF] leading-relaxed">
                    Hangi sayfaların ziyaret edildiğini, site hızını ve kampanya performansını
                    anonim olarak ölçerek hizmeti iyileştirmemize yardımcı olur.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draftAnalytics}
                  onClick={() => setDraftAnalytics((v) => !v)}
                  className={`shrink-0 w-11 h-6 rounded-full border transition-colors flex items-center px-1 cursor-pointer ${
                    draftAnalytics
                      ? "bg-[#C49A52] border-[#DFBE82] justify-end"
                      : "bg-white/10 border-white/15 justify-start"
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-[#0A0C0F] shadow-sm" />
                </button>
              </div>

              <div className="rounded-2xl bg-[#0A0C0F] border border-white/[0.08] p-4 flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-[#F4F3EF]">
                    Pazarlama &amp; Reklam Çerezleri
                  </div>
                  <p className="mt-1.5 text-xs text-[#9CA3AF] leading-relaxed">
                    İlgilendiğiniz hizmetlere uygun içerik ve duyuruların gösterilmesi ile reklam
                    geri dönüşlerinin ölçülmesi için yalnızca açık rızanızla çalışır.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draftMarketing}
                  onClick={() => setDraftMarketing((v) => !v)}
                  className={`shrink-0 w-11 h-6 rounded-full border transition-colors flex items-center px-1 cursor-pointer ${
                    draftMarketing
                      ? "bg-[#C49A52] border-[#DFBE82] justify-end"
                      : "bg-white/10 border-white/15 justify-start"
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-[#0A0C0F] shadow-sm" />
                </button>
              </div>

              <p className="text-[11px] text-[#7A8291] leading-relaxed">
                Kişisel verilerinizin işlenmesine dair tüm haklarınızı{" "}
                <Link
                  href="/kvkk"
                  onClick={() => setShowModal(false)}
                  className="text-[#DFBE82] underline underline-offset-2"
                >
                  KVKK Aydınlatma Metni
                </Link>{" "}
                ve{" "}
                <Link
                  href="/cerez-politikasi"
                  onClick={() => setShowModal(false)}
                  className="text-[#DFBE82] underline underline-offset-2"
                >
                  Çerez Politikası
                </Link>{" "}
                sayfalarında inceleyebilirsiniz.
              </p>
            </div>

            <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0D1015] flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => applyChoice(false, false)}
                className="px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-xs font-medium text-[#E5E7EB] transition-colors cursor-pointer"
              >
                Sadece Zorunlu
              </button>
              <button
                type="button"
                onClick={() => applyChoice(draftAnalytics, draftMarketing)}
                className="px-4 py-2 rounded-full border border-[#C49A52]/60 bg-[#C49A52]/15 hover:bg-[#C49A52]/25 text-xs font-semibold text-[#DFBE82] transition-colors cursor-pointer"
              >
                Seçimleri Kaydet
              </button>
              <button
                type="button"
                onClick={() => applyChoice(true, true)}
                className="px-5 py-2 rounded-full bg-[#C49A52] hover:bg-[#DFBE82] text-xs font-semibold text-[#0A0C0F] transition-colors cursor-pointer"
              >
                Tümünü Kabul Et
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
