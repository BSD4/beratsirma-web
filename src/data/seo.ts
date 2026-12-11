export const SEO_CONFIG = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.beratsirma.com.tr").replace(/\/$/, ""),
  siteName: "Berat Sırma",
  defaultTitle: "Berat Sırma | Dijital Pazarlama, Google Ads, SEO, Prodüksiyon & Web",
  defaultDescription:
    "KOBİ ve kurumsal firmalar için tek elden sosyal medya reklam yönetimi, Google Ads & SEO, yapay zekâ destekli performans pazarlama, ürün fotoğraf-video çekimi, kurumsal tanıtım filmi, grafik tasarım, kurumsal kimlik ve web sitesi çözümleri.",
  ogTitle: "Berat Sırma — Dijital Pazarlama, Google Ads, SEO, Prodüksiyon & Web",
  ogDescription:
    "Firmanızın reklam, Google görünürlüğü, video prodüksiyon, kurumsal kimlik, baskı tasarım, web sitesi ve yapay zekâ otomasyon süreçlerini tek elden ve ölçülebilir verilerle yönetiyorum.",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
};

export const SEO_KEYWORDS: string[] = [
  // Marka & Konumlandırma
  "Berat Sırma",
  "dijital pazarlama uzmanı",
  "dijital pazarlama danışmanlığı",
  "performans pazarlama uzmanı",
  "growth marketing uzmanı",
  "büyüme stratejileri danışmanı",
  "KOBİ dijital pazarlama",
  "B2B dijital pazarlama",
  "kurumsal dijital dönüşüm",

  // Sosyal Medya & Meta Reklamları (Trend)
  "sosyal medya yönetimi",
  "sosyal medya reklam yönetimi",
  "Instagram reklam yönetimi",
  "Meta Ads uzmanı",
  "Facebook Instagram sponsorlu reklam",
  "reklam bütçe yönetimi",
  "rakip analizi ve hedef kitle analizi",
  "dönüşüm oranı optimizasyonu",
  "CRO danışmanlığı",

  // Google Ads, SEO & Yapay Zekâ Arama (GEO Trend)
  "Google Ads yönetimi",
  "Google Ads uzmanı",
  "Google reklam yönetimi",
  "SEO danışmanlığı",
  "arama motoru optimizasyonu",
  "teknik SEO",
  "yerel SEO",
  "Google Haritalar SEO",
  "yapay zeka SEO",
  "GEO arama optimizasyonu",

  // Video, Reels & Prodüksiyon (Yüksek Trend)
  "kurumsal tanıtım filmi",
  "ürün fotoğraf çekimi",
  "ürün video çekimi",
  "Reels video prodüksiyon",
  "sosyal medya video çekimi",
  "reklam filmi prodüksiyonu",
  "3D ürün animasyonu",

  // Grafik Tasarım, Baskı & Kurumsal Kimlik
  "grafik tasarım hizmeti",
  "kurumsal kimlik tasarımı",
  "logo tasarımı",
  "katalog tasarımı",
  "broşür ve afiş tasarımı",
  "ambalaj tasarımı",
  "baskıya hazır grafik tasarım",

  // Web, E-Ticaret, Yapay Zekâ Otomasyon & Veri
  "kurumsal web sitesi tasarımı",
  "hızlı web tasarım",
  "e-ticaret sitesi kurulumu",
  "yapay zeka otomasyon",
  "AI iş süreçleri otomasyonu",
  "CRM kurulumu ve müşteri takibi",
  "veri analitiği ve iş zekası",
  "reklam ROI raporlama",
];

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export const SEO_FAQS: SeoFaqItem[] = [
  {
    question: "Sosyal medya reklamları ve Google Ads yönetimini birlikte mi yürütüyorsunuz?",
    answer:
      "Evet. Instagram/Facebook (Meta Ads) reklamları, Google Arama/Alışveriş reklamları ve SEO çalışmalarını tek bir büyüme planında birleştiriyorum. Rakip analizi yaparak reklam bütçenizin doğru hedef kitleye, ölçülebilir satış ve talep dönüşümü getirecek şekilde harcanmasını sağlıyorum.",
  },
  {
    question: "SEO ve Google görünürlüğü çalışmaları ne kadar sürede sonuç verir?",
    answer:
      "Google Ads reklamlarıyla ilk haftadan itibaren hedefli müşteri talepleri almaya başlarken; teknik SEO, içerik optimizasyonu ve Google Haritalar (yerel SEO) çalışmalarıyla ortalama 2–4 ay içinde reklamsız organik aramalarda kalıcı üst sıralara çıkılır.",
  },
  {
    question: "Ürün fotoğrafı, video çekimi ve kurumsal tanıtım filmi de yapıyor musunuz?",
    answer:
      "Evet. Fabrika ve tesis tanıtım filmleri, ürün fotoğraf-video çekimleri, dikey Reels reklam videoları ve 3D ürün animasyonlarının tamamını çekimden kurguya kadar üstleniyorum. Böylece reklam ve sosyal medya tarafında başka bir ekibe ihtiyaç kalmaz.",
  },
  {
    question: "Grafik tasarım ve baskı materyallerini baskıya hazır teslim ediyor musunuz?",
    answer:
      "Evet. Logo ve kurumsal kimlik, ürün kataloğu, broşür, el ilanı, fuar görselleri, kartvizit ve ambalaj tasarımlarının tümünü matbaa standartlarına uygun, CMYK renk profili ve kesim paylarıyla doğrudan baskıya hazır olarak teslim ediyorum.",
  },
  {
    question: "Kurumsal web sitesi, e-ticaret ve yapay zekâ otomasyon desteğiniz neleri kapsıyor?",
    answer:
      "Google hız ve SEO kriterlerine tam uyumlu kurumsal web siteleri, e-ticaret altyapıları, WhatsApp/form talep takibi, CRM entegrasyonları ve tekrarlayan işleri hızlandıran yapay zekâ destekli otomasyon sistemleri kuruyorum.",
  },
  {
    question: "Türkiye'nin her şehrindeki KOBİ ve kurumsal firmalarla çalışıyor musunuz?",
    answer:
      "Evet. Dijital pazarlama, Google Ads, SEO, grafik tasarım, web yazılım ve raporlama süreçlerini Türkiye genelinde uzaktan kesintisiz yönetiyorum; kurumsal tanıtım filmi ve ürün çekimleri için ise yerinde prodüksiyon desteği sağlıyorum.",
  },
];

export const SEO_SERVICE_OFFERS = [
  {
    name: "Sosyal Medya & Meta Reklam Yönetimi",
    description:
      "Instagram ve Facebook performans reklamları, ürün satışı ve marka bilinirliği kampanyaları, rakip analizi ve bütçe optimizasyonu.",
  },
  {
    name: "Google Ads & SEO (Arama Motoru Optimizasyonu)",
    description:
      "Google Arama, Alışveriş ve Haritalar reklam yönetimi, teknik SEO, yerel SEO ve yapay zekâ arama görünürlüğü (GEO).",
  },
  {
    name: "Video, Animasyon & Ürün Fotoğraf Prodüksiyonu",
    description:
      "Kurumsal tanıtım filmi, ürün fotoğraf ve video çekimi, dikey Reels reklam videoları ve 3D ürün animasyonları.",
  },
  {
    name: "Grafik Tasarım, Baskı Materyalleri & Kurumsal Kimlik",
    description:
      "Logo, kurumsal kimlik, katalog, broşür, afiş, ambalaj ve matbaaya hazır baskı tasarımları.",
  },
  {
    name: "Kurumsal Web Sitesi, E-Ticaret & Yapay Zekâ Otomasyon",
    description:
      "SEO uyumlu hızlı kurumsal web siteleri, e-ticaret sistemleri, CRM ve yapay zekâ iş otomasyonu.",
  },
  {
    name: "Veri Analitiği, Dönüşüm Optimizasyonu & Bütçe Raporlama",
    description:
      "İstatistik temelli rakip ve hedef kitle analizi, reklam geri dönüş (ROAS/ROI) takibi ve şeffaf performans raporlaması.",
  },
];
