import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getCmsContent } from "@/lib/cms-storage";
import { SEO_CONFIG } from "@/data/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description:
    "6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında Berat Sırma web sitesi ziyaretçi ve iletişim formu aydınlatma metni.",
  alternates: {
    canonical: "/kvkk",
  },
  openGraph: {
    title: "KVKK Aydınlatma Metni | Berat Sırma",
    url: `${SEO_CONFIG.siteUrl}/kvkk`,
  },
};

export default async function KvkkPage() {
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
            <ShieldCheck className="w-4 h-4 text-[#C49A52]" />
            <span>6698 SAYILI KVKK</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Kişisel Verilerin Korunması{" "}
            <span className="font-serif italic font-medium text-[#DFBE82]">
              Aydınlatma Metni
            </span>
          </h1>
          <p className="mt-4 text-sm text-[#9CA3AF]">
            Son güncelleme: Aralık 2026 · Veri Sorumlusu: {cms.site.name} ({SEO_CONFIG.siteUrl})
          </p>

          <div className="mt-10 space-y-8 text-sm sm:text-base text-[#C4C9D4] leading-relaxed">
            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">1. Veri Sorumlusu</h2>
              <p>
                6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca, kişisel
                verileriniz veri sorumlusu sıfatıyla <strong className="text-[#F4F3EF]">{cms.site.name}</strong>{" "}
                tarafından aşağıda açıklanan kapsamda hukuka ve dürüstlük kurallarına uygun olarak
                işlenebilecektir.
              </p>
              <p className="text-xs sm:text-sm text-[#9CA3AF]">
                İletişim: {cms.site.email} · Telefon: {cms.site.phoneDisplay} · Web:{" "}
                {SEO_CONFIG.siteUrl}
              </p>
            </section>

            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">
                2. İşlenen Kişisel Verileriniz
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-[#F4F3EF]">Kimlik ve İletişim Bilgileri:</strong> İletişim
                  formu aracılığıyla paylaştığınız ad-soyad, firma/marka adı, e-posta adresi,
                  telefon numarası ve talep/mesaj içeriğiniz.
                </li>
                <li>
                  <strong className="text-[#F4F3EF]">İşlem Güvenliği ve Analiz Verileri:</strong>{" "}
                  Yalnızca açık rıza vermeniz halinde Google Analytics (GA4) ve/veya çerezler
                  aracılığıyla anonimleştirilmiş ziyaret istatistikleri, yönlendiren sayfa (UTM)
                  bilgileri ve teknik cihaz verileri.
                </li>
              </ul>
            </section>

            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">
                3. Kişisel Verilerin İşlenme Amaçları
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Teklif, ön görüşme ve hizmet taleplerinizin değerlendirilerek size dönüş yapılması,</li>
                <li>İş geliştirme, proje planlama ve sözleşme öncesi iletişim süreçlerinin yürütülmesi,</li>
                <li>Web sitesinin güvenliğinin, hızının ve kullanıcı deneyiminin iyileştirilmesi,</li>
                <li>Yasal yükümlülüklerin yerine getirilmesi ve olası uyuşmazlıklarda hakların korunması.</li>
              </ul>
            </section>

            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">
                4. Verilerin Aktarılması ve Saklama Altyapısı
              </h2>
              <p>
                Kişisel verileriniz hiçbir şekilde üçüncü taraflara satılmaz veya izinsiz reklam
                listelerine aktarılmaz. İletişim formundan gönderdiğiniz mesajlar yalnızca size
                dönüş yapılabilmesi amacıyla güvenli bulut barındırma (Vercel) ve e-posta iletim
                (Resend) altyapıları üzerinden doğrudan veri sorumlusunun e-posta kutusuna iletilir.
                Analiz çerezlerine onay vermeniz durumunda anonimleştirilmiş trafik verileri Google
                Analytics (GA4) hizmetine aktarılabilir.
              </p>
            </section>

            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">
                5. Toplama Yöntemi ve Hukuki Sebep
              </h2>
              <p>
                Verileriniz web sitesindeki iletişim formu, e-posta, telefon/WhatsApp iletişimi ve
                açık rızanıza bağlı çerezler üzerinden elektronik ortamda; KVKK&apos;nın 5. maddesinde
                yer alan <em>&ldquo;bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması&rdquo;</em>,{" "}
                <em>&ldquo;ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri
                sorumlusunun meşru menfaati&rdquo;</em> ve analiz/pazarlama çerezleri bakımından{" "}
                <em>&ldquo;açık rıza&rdquo;</em> hukuki sebeplerine dayanılarak işlenmektedir.
              </p>
            </section>

            <section className="rounded-2xl bg-[#12151B] border border-white/[0.08] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-semibold text-[#F4F3EF]">
                6. KVKK Madde 11 Kapsamındaki Haklarınız
              </h2>
              <p>
                KVKK&apos;nın 11. maddesi uyarınca veri sorumlusuna başvurarak; kişisel verilerinizin
                işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını öğrenme,
                eksik veya yanlış işlenmişse düzeltilmesini isteme, silinmesini veya yok edilmesini
                talep etme ve kanuna aykırı işleme nedeniyle zarara uğramanız halinde giderilmesini
                isteme haklarına sahipsiniz.
              </p>
              <p>
                Bu haklarınıza ilişkin taleplerinizi{" "}
                <a
                  href={`mailto:${cms.site.email}`}
                  className="text-[#DFBE82] underline underline-offset-2"
                >
                  {cms.site.email}
                </a>{" "}
                adresine e-posta göndererek iletebilirsiniz; başvurularınız en geç 30 gün içinde
                sonuçlandırılır.
              </p>
            </section>

            <div className="pt-4 flex flex-wrap items-center gap-4 text-sm">
              <Link
                href="/cerez-politikasi"
                className="text-[#DFBE82] underline underline-offset-4 hover:text-[#F4F3EF]"
              >
                Çerez Politikası&apos;nı İncele →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer site={cms.site} copyrightName={cms.footer.copyrightName} />
    </div>
  );
}
