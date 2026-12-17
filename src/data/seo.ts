export const SEO_CONFIG = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.beratsirma.com.tr").replace(/\/$/, ""),
  siteName: "Berat Sırma",
  defaultTitle: "Berat Sırma | Dijital Pazarlama, Sosyal Medya, Google Reklam & Tasarım",
  defaultDescription:
    "İşletmeniz için sosyal medya yönetimi, Instagram ve Google reklamları, Google'da ilk sayfaya çıkma (SEO), ürün fotoğraf-video çekimi, kurumsal tanıtım filmi, grafik tasarım, katalog, kurumsal kimlik, web sitesi, e-ticaret ve WhatsApp yapay zekâ otomasyonunu tek elden sunuyorum.",
  ogTitle: "Berat Sırma — Dijital Pazarlama, Sosyal Medya, Google Reklam, Çekim & Web",
  ogDescription:
    "Sosyal medya yönetimi, Instagram & Google reklamları, SEO, ürün fotoğraf-video çekimi, tanıtım filmi, grafik tasarım, e-katalog, web sitesi ve yapay zekâ otomasyonu — firmanızın tüm dijital işleri tek elden.",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  gaMeasurementId: (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-YBRBGHNNRH").trim(),
};

export const SEO_KEYWORDS: string[] = [
  // Marka & 360 Derece Dijital Reklam
  "Berat Sırma",
  "dijital pazarlama",
  "dijital pazarlama uzmanı",
  "dijital pazarlama danışmanlığı",
  "360 derece dijital pazarlama",
  "dijital reklam",
  "dijital reklam yönetimi",
  "internet reklamcılığı",
  "reklam yönetimi",
  "firma reklam yönetimi",
  "satış artırma reklamları",
  "kobi dijital pazarlama",
  "kobi dijital dönüşüm",

  // Sosyal Medya Yönetimi & Instagram / Facebook Reklamları
  "sosyal medya yönetimi",
  "kurumsal sosyal medya yönetimi",
  "profesyonel sosyal medya yönetimi",
  "sosyal medya danışmanlığı",
  "sosyal medya içerik üretimi",
  "sosyal medya içerik planı",
  "sosyal medya görsel tasarımı",
  "sosyal medya post tasarımı",
  "sosyal medya reklam",
  "sosyal medya reklam yönetimi",
  "sosyal medya reklam verme",
  "instagram hesap yönetimi",
  "instagram reklam verme",
  "instagram reklam yönetimi",
  "instagram sponsorlu reklam",
  "instagram satış reklamları",
  "instagram whatsapp reklamı verme",
  "instagram reels reklam yönetimi",
  "instagram seo",
  "instagram keşfet artırma",
  "facebook reklam yönetimi",
  "meta reklam yöneticisi",
  "e-ticaret sosyal medya pazarlama",
  "reklam bütçe yönetimi",
  "rakip analizi",

  // Google Reklamları (Google Ads) & SEO (Google'da İlk Sayfaya Çıkma)
  "google reklam",
  "google reklam verme",
  "google ads yönetimi",
  "google ads uzmanı",
  "google ads danışmanlığı",
  "google arama ağı reklamları",
  "e-ticaret google reklamları",
  "google da ilk sırada çıkma",
  "google da ilk sayfaya çıkma",
  "google da üst sıralara çıkma",
  "google sıralama yükseltme",
  "google haritalar kaydı",
  "google haritalar üst sırada çıkma",
  "google haritalar optimizasyonu",
  "seo hizmeti",
  "seo çalışması",
  "seo uzmanı",
  "seo danışmanlığı",
  "yerel seo hizmeti",
  "site içi seo hizmeti",
  "e-ticaret seo",
  "arama motoru optimizasyonu",

  // Ürün Fotoğrafı, Video Çekimi, Tanıtım Filmi & Reels
  "ürün fotoğraf çekimi",
  "profesyonel ürün fotoğrafçısı",
  "e-ticaret ürün çekimi",
  "ambalaj ürün çekimi",
  "ürün video çekimi",
  "ürün tanıtım videosu",
  "tanıtım filmi çekimi",
  "kurumsal tanıtım filmi",
  "firma tanıtım filmi",
  "şirket tanıtım videosu",
  "fabrika tanıtım filmi",
  "imalat tesisi tanıtım filmi",
  "endüstriyel tanıtım filmi",
  "lansman filmi",
  "reklam filmi çekimi",
  "reels video çekimi",
  "instagram video çekimi",
  "dikey video reklam",
  "sosyal medya video prodüksiyon",
  "3d ürün animasyonu",

  // Grafik Tasarım, Katalog, Baskı & Kurumsal Kimlik
  "grafik tasarım",
  "grafik tasarım hizmeti",
  "profesyonel grafik tasarım",
  "dijital reklam tasarımı",
  "banner tasarımı",
  "logo tasarımı",
  "kurumsal kimlik tasarımı",
  "logo ve kurumsal kimlik paketi",
  "marka kimliği oluşturma",
  "katalog tasarımı",
  "kurumsal katalog hazırlama",
  "ürün kataloğu tasarımı",
  "e-katalog tasarımı",
  "pdf katalog tasarımı",
  "dijital katalog tasarımı",
  "broşür tasarımı",
  "afiş tasarımı",
  "el ilanı tasarımı",
  "kartvizit tasarımı",
  "antetli kağıt tasarımı",
  "ambalaj tasarımı",
  "ambalaj ve etiket tasarımı",
  "kutu tasarımı",
  "baskı tasarımı",
  "fuar görsel tasarımı",

  // Web Sitesi, E-Ticaret & Yapay Zekâ / WhatsApp Otomasyon
  "web sitesi yaptırma",
  "kurumsal web sitesi",
  "kurumsal site yaptırma",
  "firma web sitesi",
  "web tasarım",
  "profesyonel web tasarım",
  "özel web sitesi",
  "çok dilli web sitesi",
  "e-ihracat web sitesi",
  "e-ticaret sitesi yaptırma",
  "e-ticaret sitesi kurma",
  "e-ticaret sitesi kurulumu",
  "pazaryeri entegrasyonu",
  "yapay zeka otomasyon",
  "whatsapp yapay zeka asistanı",
  "whatsapp chatbot kurulumu",
  "whatsapp otomatik cevap sistemi",
  "iş süreçleri otomasyonu",
  "müşteri takip sistemi",
  "teklif ve müşteri takip sistemi",
];

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export const SEO_FAQS: SeoFaqItem[] = [
  {
    question: "Sosyal medya yönetimi ve Instagram reklamlarını birlikte mi yapıyorsunuz?",
    answer:
      "Evet. Hesabınızın düzenli içerik planını, post tasarımlarını ve Reels videolarını hazırlıyor; Instagram ve Facebook reklamlarını rakip analizi yaparak doğru müşteriye ulaşacak, satış ve talep getirecek şekilde yönetiyorum.",
  },
  {
    question: "Instagram WhatsApp reklamı ve ürün satışı reklamları kuruyor musunuz?",
    answer:
      "Evet. Tek tıkla WhatsApp'a müşteri mesajı getiren reklamlar, direkt form/teklif toplayan kampanyalar ve e-ticaret ürün satışı reklamlarını bütçeniz boşa gitmeyecek şekilde kurup her hafta optimize ediyorum.",
  },
  {
    question: "Google reklamları ve Google'da ilk sayfaya çıkma (SEO) ne kadar sürede sonuç verir?",
    answer:
      "Google reklamlarıyla (Google Ads) ilk haftadan itibaren aramalarda üst sıralarda çıkıp müşteri telefonu ve teklif talebi almaya başlarsınız. SEO ve Google Haritalar optimizasyonu ile 2–4 ay içinde reklamsız aramalarda da kalıcı olarak üst sıralara çıkarsınız.",
  },
  {
    question: "Ürün fotoğraf çekimi, fabrika tanıtım filmi ve Reels video çekimi yapıyor musunuz?",
    answer:
      "Evet. E-ticaret ürün fotoğraf-video çekimi, kurumsal firma ve fabrika tanıtım filmi, dikey Instagram Reels reklam videoları ve 3D ürün animasyonlarını çekimden kurguya kadar tek elden üstleniyorum.",
  },
  {
    question: "Logo, kurumsal kimlik, e-katalog, broşür ve ambalaj tasarımlarını baskıya hazır mı teslim ediyorsunuz?",
    answer:
      "Evet. Logo ve kurumsal kimlik paketi, matbu ve dijital PDF e-katalog, broşür, afiş, el ilanı, kartvizit, fuar görselleri ve ambalaj/etiket tasarımlarının tamamını doğrudan matbaaya verebileceğiniz şekilde baskıya hazır teslim ediyorum.",
  },
  {
    question: "Kurumsal web sitesi, e-ticaret sitesi ve çok dilli ihracat sitesi yapıyor musunuz?",
    answer:
      "Evet. Telefonda ve bilgisayarda çok hızlı açılan, Google aramalarına (SEO) tam uyumlu kurumsal firma web siteleri, çok dilli e-ihracat siteleri ve ödeme/kargo entegreli e-ticaret siteleri kuruyorum.",
  },
  {
    question: "WhatsApp yapay zekâ asistanı ve müşteri takip otomasyonu kuruyor musunuz?",
    answer:
      "Evet. Müşterilerin fiyat, ürün bilgisi, adres ve randevu sorularını 7/24 doğal dille yanıtlayan WhatsApp yapay zekâ asistanları, web formu/reklam taleplerini tek yerde toplayan müşteri takip sistemleri ve iş süreçleri otomasyonları kuruyorum.",
  },
  {
    question: "Türkiye'nin her şehrindeki firmalarla çalışıyor musunuz?",
    answer:
      "Evet. Sosyal medya yönetimi, Instagram ve Google reklamları, SEO, grafik tasarım, web sitesi ve yapay zekâ otomasyon süreçlerini Türkiye'nin her yerindeki firmalar için uzaktan kesintisiz yürütüyorum; tanıtım filmi ve ürün çekimleri için de yerinde çekim desteği sağlıyorum.",
  },
];

export const SEO_SERVICE_OFFERS = [
  {
    name: "Sosyal Medya Yönetimi & Instagram / Facebook Reklamları",
    description:
      "Kurumsal sosyal medya yönetimi, içerik planı, Instagram WhatsApp reklamı, ürün satışı ve bilinirlik reklamları, Reels reklam yönetimi, rakip analizi ve bütçe yönetimi.",
  },
  {
    name: "Google Reklamları (Google Ads), SEO & Google Haritalar",
    description:
      "Google arama ağı reklamları, e-ticaret Google reklamları, Google'da ilk sayfaya çıkma (SEO çalışması) ve Google Haritalar optimizasyonu.",
  },
  {
    name: "Ürün Fotoğraf Çekimi, Tanıtım Filmi & Reels Video Prodüksiyon",
    description:
      "E-ticaret ürün fotoğraf ve video çekimi, kurumsal firma ve fabrika tanıtım filmi, Instagram Reels çekimi ve 3D ürün animasyonu.",
  },
  {
    name: "Grafik Tasarım, Kurumsal Kimlik, Katalog & Ambalaj Tasarımı",
    description:
      "Logo ve kurumsal kimlik paketi, matbu ve dijital PDF e-katalog, broşür, afiş, kartvizit, fuar görselleri, ambalaj/etiket tasarımı ve baskıya hazır teslim.",
  },
  {
    name: "Kurumsal Web Sitesi, E-Ticaret & WhatsApp Yapay Zekâ Otomasyonu",
    description:
      "Hızlı kurumsal firma web sitesi, çok dilli e-ihracat sitesi, e-ticaret kurulumu, WhatsApp yapay zekâ asistanı ve müşteri takip sistemi.",
  },
  {
    name: "Rakip Analizi & Reklam Bütçe Raporlama",
    description:
      "İstatistik temelli rakip ve müşteri analizi, reklam bütçesinin verimli kullanılması ve anlaşılır aylık sonuç raporları.",
  },
];
