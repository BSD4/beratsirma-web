import type { CmsContent } from "@/types/cms";
import {
  CONTACT_TOPICS,
  HERO_SERVICES,
  PROBLEM_SOLUTIONS,
  REELS_LINKS,
  SERVICES,
  SITE,
} from "@/data/site";
import { PORTFOLIO_ARCHIVE, REFERENCES } from "@/data/portfolio-archive";

const PREVIEW_META: Record<string, { image: string; caption: string; tag: string }> = {
  "01": {
    image: "/services/sosyal-medya.jpg",
    caption: "Meta Ads · Ürün satışı, bilinirlik & rakip analizi",
    tag: "SOSYAL MEDYA & REKLAM",
  },
  "02": {
    image: "/services/google-seo.jpg",
    caption: "Google Ads & SEO · Aramalarda ilk sıralarda görünürlük",
    tag: "GOOGLE ADS & SEO",
  },
  "03": {
    image: "/services/produksiyon.jpg",
    caption: "Ürün çekimi, kurumsal tanıtım filmi, Reels & 3D animasyon",
    tag: "VİDEO & PRODÜKSİYON",
  },
  "04": {
    image: "/services/grafik-baski.jpg",
    caption: "Kurumsal kimlik, katalog, broşür, ambalaj & baskıya hazırlık",
    tag: "GRAFİK & BASKI",
  },
  "05": {
    image: "/services/web-otomasyon.jpg",
    caption: "Hızlı kurumsal web sitesi, e-ticaret, CRM & AI otomasyon",
    tag: "WEB & TEKNOLOJİ",
  },
  "06": {
    image: "/services/veri-analitigi.jpg",
    caption: "İstatistik temelli raporlama, rakip analizi & bütçe optimizasyonu",
    tag: "VERİ & BÜYÜME",
  },
};

const SERVICE_VISUALS: Record<string, string> = {
  "hizmet-sosyal-medya": "/services/sosyal-medya.jpg",
  "hizmet-google-seo": "/services/google-seo.jpg",
  "hizmet-produksiyon": "/services/produksiyon.jpg",
  "hizmet-grafik-baski": "/services/grafik-baski.jpg",
  "hizmet-web-ai": "/services/web-otomasyon.jpg",
  "hizmet-veri": "/services/veri-analitigi.jpg",
};

export const DEFAULT_CMS_CONTENT: CmsContent = {
  site: {
    name: SITE.name,
    brandDot: SITE.brandDot,
    roleBadge: SITE.roleBadge,
    roleTitle: SITE.roleTitle,
    description: SITE.description,
    email: SITE.email,
    phoneDisplay: SITE.phoneDisplay,
    phoneRaw: SITE.phoneRaw,
    whatsappUrl: SITE.whatsappUrl,
    instagramUrl: SITE.instagramUrl,
    instagramHandle: SITE.instagramHandle,
    facebookUrl: SITE.facebookUrl,
    location: SITE.location,
    navLinks: SITE.navLinks,
    contactTopics: CONTACT_TOPICS,
  },
  hero: {
    line1: "Firmanızın reklam, tasarım,",
    line2: "video ve Google süreçlerini",
    line3Italic: "tek elden yönetiyorum.",
    description:
      "Ben Berat Sırma. Sosyal medya reklamları, Google Ads & SEO, ürün fotoğraf-video çekimi, tanıtım filmi, grafik tasarım & baskı materyalleri, kurumsal kimlik ve web sitesi — işletmenizin büyümesi için gereken tüm çalışmaları tek muhatap olarak yürütüyorum.",
    primaryCta: "Teklif / Ön Görüşme Alın",
    secondaryCta: "Çalışmaları İncele",
    stats: [
      { value: "29+", label: "Referans Marka" },
      { value: "1000+", label: "Yayında İş & Video" },
      { value: "6", label: "Ana Hizmet Alanı" },
    ],
    tickerItems: [
      "SOSYAL MEDYA REKLAMLARI",
      "GOOGLE ADS & SEO",
      "KURUMSAL TANITIM FİLMİ",
      "ÜRÜN FOTOĞRAF & VİDEO ÇEKİMİ",
      "GRAFİK TASARIM & BASKI",
      "KURUMSAL KİMLİK & KATALOG",
      "WEB SİTESİ & E-TİCARET",
      "3D ANİMASYON & REELS",
      "VERİ ANALİTİĞİ & BÜTÇE YÖNETİMİ",
    ],
    previewServices: HERO_SERVICES.map((s) => ({
      ...s,
      image: PREVIEW_META[s.code]?.image || "/services/sosyal-medya.jpg",
      caption: PREVIEW_META[s.code]?.caption || s.shortDesc,
      tag: PREVIEW_META[s.code]?.tag || s.title.toUpperCase(),
    })),
  },
  problems: {
    eyebrow: "NEDEN BİZİMLE ÇALIŞMALISINIZ?",
    headingPrefix: "Firmaların yaşadığı ",
    headingItalic: "3 temel sorun",
    headingSuffix: " ve net çözümümüz.",
    subheading:
      "Karmaşık ajans cümleleri yerine doğrudan işletmenizin günlük gerçeklerine odaklanıyoruz. Aşağı kaydırarak her sorunun nasıl çözüldüğünü inceleyin.",
    ctaEyebrow: "ÜCRETSİZ 20 DAKİKALIK ÖN DEĞERLENDİRME",
    ctaText:
      "Bu sorunlardan biri firmanızda da varsa mevcut durumunuzu birlikte inceleyip net bir yol haritası çıkaralım.",
    ctaButton: "Hemen Görüşelim",
    items: PROBLEM_SOLUTIONS,
  },
  servicesSection: {
    eyebrow: "HİZMETLERİMİZ VE AÇIKLAMALARI",
    headingPrefix: "İşletmeniz için somut olarak ",
    headingItalic: "sunduğum 6 hizmet alanı.",
    subheading:
      "Her hizmetin detayını görmek için satıra tıklayın veya hepsini tek seferde açın.",
    items: SERVICES.map((s) => ({
      ...s,
      visual: SERVICE_VISUALS[s.id] || "/services/sosyal-medya.jpg",
    })),
  },
  referencesSection: {
    eyebrow: "REFERANSLARIMIZ",
    headingPrefix: "Farklı sektörlerden ",
    headingItalic: "birlikte çalıştığımız firmalar.",
    subheading:
      "Sanayi, makine, otomotiv, inşaat, sigorta, gıda ve perakende sektörlerinden güvenen markalar.",
    items: REFERENCES,
  },
  portfolioSection: {
    eyebrow: "PORTFOLYO VİTRİNİ",
    headingPrefix: "Web, sosyal medya, video ve baskı: ",
    headingItalic: "seçili işlerimiz.",
    subheading:
      "Kategori seçin; videoları sayfa içinde sinema modunda izleyin, görselleri büyütün veya PDF katalogları tek tıkla inceleyin.",
    items: PORTFOLIO_ARCHIVE,
    reelsLinks: REELS_LINKS,
  },
  about: {
    eyebrow: "BERAT SIRMA KİMDİR?",
    headingPrefix: "Veriyi anlayan, pazarlamayı bilen, ",
    headingItalic: "işi sahiplenen ortağınız.",
    paragraphs: [
      "İstatistik temelli yaklaşımımla kariyerim boyunca dijital pazarlama, sosyal medya reklam yönetimi, Google Ads & SEO, grafik tasarım, prodüksiyon, veri analitiği ve web teknolojileri alanlarında hem teknik hem ticari tarafta aktif olarak çalıştım.",
      "Kendimi klasik bir reklam ajansı veya yalnızca tek bir alana bakan freelancer olarak değil; şirketlerin büyüme ve dijitalleşme süreçlerini gerçekten sahiplenen stratejik bir iş ortağı olarak konumlandırıyorum.",
      "Amacım net: Firmanıza vakit kaybettirmeden, anlaşılır bir dille ve şeffaf rakamlarla daha fazla müşteri, daha güçlü marka ve daha düzenli bir dijital sistem kazandırmak.",
    ],
    credentials: [
      {
        code: "01",
        title: "İstatistik Temelli Yaklaşım",
        desc: "Kararları tahmine göre değil, gerçek veri ve ölçümlemeye göre alırım.",
      },
      {
        code: "02",
        title: "Tek Kişide Çoklu Uzmanlık",
        desc: "Reklam, sosyal medya, fotoğraf/video, baskı, web ve analitiği bir arada yürütürüm.",
      },
      {
        code: "03",
        title: "Doğrudan Ticari Sonuç",
        desc: "Sadece görünürlük değil; müşteri talebi, satış ve verimlilik artışı hedeflerim.",
      },
      {
        code: "04",
        title: "Sektör Sınırlaması Yok",
        desc: "KOBİ’lerden büyük kurumlara kadar her işletmenin yapısına özel çalışırım.",
      },
    ],
  },
  contact: {
    eyebrow: "STRATEJİK GÖRÜŞME",
    headingPrefix: "Firmanız için neler yapabileceğimizi ",
    headingItalic: "birlikte konuşalım.",
    subheading:
      "Kısa bir mesaj bırakın ya da WhatsApp / telefon üzerinden doğrudan ulaşın. 20 dakikalık ücretsiz ön görüşmede işletmenizin mevcut durumunu konuşup net bir plan çıkaralım.",
    formTitle: "Hızlı Mesaj Gönderin",
    formSubtitle: "Form doğrudan e-postama düşer, 24 saat içinde dönüş yaparım.",
    badgeText: "ÜCRETSİZ ÖN DEĞERLENDİRME",
    whatsappTitle: "WhatsApp ile Hızlı Yazın",
    whatsappSubtitle: "Doğrudan hızlı ön görüşme planlamak için",
    privacyNote:
      "Tüm mesajlar doğrudan Berat Sırma'ya ulaşır ve gizlilik içinde değerlendirilir.",
  },
  footer: {
    copyrightName: SITE.name,
  },
};
