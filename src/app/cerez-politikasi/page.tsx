import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cookie } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { getCmsContent } from "@/lib/cms-storage";
import { SEO_CONFIG } from "@/data/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description:
    "Berat Sırma web sitesinde kullanılan zorunlu, analiz (Google Analytics GA4) ve pazarlama çerezleri ile tercih yönetim rehberi.",
  alternates: {
    canonical: "/cerez-politikasi",
  },
  openGraph: {
    title: "Çerez Politikası | Berat Sırma",
    url: `${SEO_CONFIG.siteUrl}/cerez-politikasi`,
  },
};

const COOKIE_TABLE = [
  {
    name: "bs_cookie_consent_v1",
    category: "Zorunlu (Yerel Depolama)",
    purpose: "Çerez tercihlerinizi hatırlayarak her ziyarette yeniden sorulmasını önler.",
    duration: "Tarayıcı temizlenene kadar",
  },
  {
    name: "_ga, _ga_*",
    category: "Analiz & Performans (Google Analytics GA4)",
    purpose:
      "Yalnızca onay vermeniz halinde sayfa görüntülenmelerini, kampanya (UTM) performansını ve site kullanımını anonim olarak ölçer.",
    duration: "En fazla 14 ay",
  },
  {
    name: "_fbp (Opsiyonel)",
    category: "Pazarlama (Meta Pixel)",
    purpose:
      "Yalnızca pazarlama çerezlerine açık rıza vermeniz ve reklam ölçümü aktifse dönüşüm istatistikleri için kullanılır.",
    duration: "90 gün",
  },
];

export default async function CookiePolicyPage() {
  const cms = await getCmsContent();

  return (
    <div id="top" className="min-h-screen flex flex-col bg-obsidian text-[#F4F3EF]">
      <Navbar site={cms.site} />
      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A7AEBA] hover:text-[#DFBE82] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#DFBE82] uppercase mb-3">
            <Cookie className="w-4 h-4 text-[#C49A52]" />
            <span>ÇEREZ YÖNETİMİ</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Çerez{" "}
            <span className="font-serif italic font-medium text-[#DFBE82]">
              Politikası
            </span>
          </h1>
          <p className="mt-4 text-sm text-[#9CA3AF]">
            Son güncelleme: Aralık 2026 · {SEO_CONFIG.siteUrl}
          </p>

          <div className="mt-8">
            <CookieSettingsButton variant="button" />
          </div>

          <div className="mt-10 space-y-8 text-sm sm:text-base text-[#C4C9D4] leading-relaxed">
            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">1. Çerez Nedir?</h2>
              <p>
                Çerezler (cookies), bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla
                cihazınıza kaydedilen küçük metin dosyalarıdır. Sitenin güvenli çalışması,
                tercihlerinizin hatırlanması ve yalnızca onay vermeniz halinde ziyaretçi
                istatistiklerinin ölçülmesi için kullanılırlar.
              </p>
            </section>

            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">
                2. Sitemizde Kullanılan Çerez Türleri
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[#DFBE82] font-mono text-[11px] uppercase">
                      <th className="py-3 pr-4">Çerez / Anahtar</th>
                      <th className="py-3 pr-4">Kategori</th>
                      <th className="py-3 pr-4">Kullanım Amacı</th>
                      <th className="py-3">Saklama Süresi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {COOKIE_TABLE.map((row) => (
                      <tr key={row.name}>
                        <td className="py-3.5 pr-4 font-mono text-xs text-[#F4F3EF]">
                          {row.name}
                        </td>
                        <td className="py-3.5 pr-4 text-[#E5E7EB]">{row.category}</td>
                        <td className="py-3.5 pr-4 text-[#B4BCC9]">{row.purpose}</td>
                        <td className="py-3.5 text-[#9CA3AF] whitespace-nowrap">
                          {row.duration}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">
                3. Google Consent Mode v2 &amp; Açık Rıza İlkesi
              </h2>
              <p>
                Sitemizde varsayılan olarak analiz ve pazarlama çerezleri{" "}
                <strong className="text-[#F4F3EF]">kapalı (reddedilmiş)</strong> başlar. Siz
                &ldquo;Tümünü Kabul Et&rdquo; veya &ldquo;Tercihleri Yönet&rdquo; üzerinden onay
                vermediğiniz sürece Google Analytics (GA4) veya pazarlama etiketleri tarayıcınıza
                çerez yazmaz.
              </p>
            </section>

            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">
                4. Çerez Tercihlerinizi Nasıl Değiştirebilirsiniz?
              </h2>
              <p>
                Sayfanın alt bilgisindeki (Footer) <strong className="text-[#F4F3EF]">Çerez Tercihleri</strong>{" "}
                bağlantısından veya yukarıdaki butondan tercihlerinizi dilediğiniz an değiştirebilir,
                ayrıca tarayıcınızın (Chrome, Safari, Edge, Firefox) ayarlarından mevcut çerezleri
                silebilir veya engelleyebilirsiniz.
              </p>
            </section>

            <div className="pt-4 flex flex-wrap items-center gap-4 text-sm">
              <Link
                href="/kvkk"
                className="text-[#DFBE82] underline underline-offset-4 hover:text-[#F4F3EF]"
              >
                KVKK Aydınlatma Metni&apos;ni İncele →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer site={cms.site} copyrightName={cms.footer.copyrightName} />
    </div>
  );
}
