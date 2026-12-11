export const SEO_CONFIG = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.beratsirma.com.tr").replace(/\/$/, ""),
  siteName: "Berat Sırma",
  defaultTitle: "Berat Sırma | Dijital Pazarlama, Sosyal Medya, Google Reklam & Tasarım",
  defaultDescription:
    "İşletmeniz için sosyal medya yönetimi, Instagram ve Google reklamları, Google'da üst sıralara çıkma (SEO), ürün fotoğraf ve video çekimi, tanıtım filmi, grafik tasarım, katalog, kurumsal kimlik ve web sitesi hizmetlerini tek elden sunuyorum.",
  ogTitle: "Berat Sırma — Dijital Pazarlama, Sosyal Medya, Google Reklam, Çekim & Web",
  ogDescription:
    "Sosyal medya yönetimi, Instagram & Google reklamları, SEO, ürün fotoğraf-video çekimi, tanıtım filmi, grafik tasarım, baskı ve web sitesi — firmanızın tüm reklam ve dijital işleri tek elden.",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
};

export const SEO_KEYWORDS: string[] = [
  // Marka & Genel Dijital Reklam
  "Berat Sırma",
  "dijital pazarlama",
  "dijital pazarlama uzmanı",
  "dijital reklam",
  "internet reklamcılığı",
  "reklam yönetimi",
  "firma reklam yönetimi",
  "satış artırma reklamları",

  // Sosyal Medya & Instagram / Facebook Reklamları
  "sosyal medya yönetimi",
  "sosyal medya reklam",
  "sosyal medya reklam yönetimi",
  "sosyal medya reklam verme",
  "sosyal medya danışmanlığı",
  "sosyal medya içerik üretimi",
  "instagram reklam verme",
  "instagram reklam yönetimi",
  "instagram sponsorlu reklam",
  "facebook reklam yönetimi",
  "reklam bütçe yönetimi",
  "rakip analizi",

  // Google Reklamları & SEO (Google'da İlk Sırada Çıkma)
  "google reklam",
  "google reklam verme",
  "google ads yönetimi",
  "google ads uzmanı",
  "google da ilk sırada çıkma",
  "google da üst sıralara çıkma",
  "google haritalar kaydı",
  "google haritalar üst sırada çıkma",
  "seo hizmeti",
  "seo çalışması",
  "seo uzmanı",
  "arama motoru optimizasyonu",

  // Ürün Fotoğrafı, Video Çekimi, Tanıtım Filmi & Reels
  "ürün fotoğraf çekimi",
  "ürün video çekimi",
  "tanıtım filmi çekimi",
  "kurumsal tanıtım filmi",
  "firma tanıtım filmi",
  "fabrika tanıtım filmi",
  "reklam filmi çekimi",
  "reels video çekimi",
  "instagram video çekimi",
  "tanıtım videosu",
  "3d ürün animasyonu",

  // Grafik Tasarım, Baskı & Kurumsal Kimlik
  "grafik tasarım",
  "grafik tasarım hizmeti",
  "logo tasarımı",
  "kurumsal kimlik tasarımı",
  "katalog tasarımı",
  "broşür tasarımı",
  "afiş tasarımı",
  "el ilanı tasarımı",
  "kartvizit tasarımı",
  "ambalaj tasarımı",
  "kutu tasarımı",
  "baskı tasarımı",
  "sosyal medya post tasarımı",

  // Web Sitesi, E-Ticaret & İş Kolaylaştıran Sistemler
  "web sitesi yaptırma",
  "kurumsal web sitesi",
  "firma web sitesi",
  "web tasarım",
  "e-ticaret sitesi yaptırma",
  "e-ticaret sitesi kurulumu",
  "yapay zeka otomasyon",
  "müşteri takip sistemi",
];

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export const SEO_FAQS: SeoFaqItem[] = [
  {
    question: "Sosyal medya yönetimi ve Instagram reklamlarını birlikte mi yapıyorsunuz?",
    answer:
      "Evet. Hesabınızın düzenli içeriklerini, tasarım ve Reels videolarını hazırlıyor; Instagram ve Facebook reklamlarını rakip analizi yaparak doğru müşteriye ulaşacak ve satış/talep getirecek şekilde yönetiyorum.",
  },
  {
    question: "Google reklamları ve Google'da üst sıralara çıkma (SEO) ne kadar sürede sonuç verir?",
    answer:
      "Google reklamlarıyla (Google Ads) ilk haftadan itibaren aramalarda görünür olup müşteri telefonu ve teklif talebi almaya başlarsınız. SEO ve Google Haritalar çalışmalarıyla ise 2–4 ay içinde reklamsız aramalarda da kalıcı olarak üst sıralara çıkarsınız.",
  },
  {
    question: "Ürün fotoğraf çekimi, video çekimi ve tanıtım filmi de yapıyor musunuz?",
    answer:
      "Evet. Firma ve fabrika tanıtım filmi, ürün fotoğraf-video çekimi, Instagram Reels videoları ve 3D ürün animasyonlarını çekimden kurguya kadar tek elden yapıyorum. Başka bir fotoğrafçı ya da prodüksiyon ekibi aramanıza gerek kalmaz.",
  },
  {
    question: "Logo, katalog, broşür ve ambalaj tasarımlarını baskıya hazır mı teslim ediyorsunuz?",
    answer:
      "Evet. Logo ve kurumsal kimlik, ürün kataloğu, broşür, afiş, el ilanı, kartvizit ve ambalaj/kutu tasarımlarının tamamını doğrudan matbaaya verebileceğiniz şekilde baskıya hazır teslim ediyorum.",
  },
  {
    question: "Firma web sitesi ve e-ticaret sitesi kurulumu da yapıyor musunuz?",
    answer:
      "Evet. Telefonda ve bilgisayarda hızlı açılan, Google aramalarına uyumlu kurumsal web siteleri, e-ticaret siteleri, WhatsApp/form müşteri takip sistemleri ve işlerinizi hızlandıran yapay zekâ otomasyonları kuruyorum.",
  },
  {
    question: "Türkiye'nin her şehrindeki firmalarla çalışıyor musunuz?",
    answer:
      "Evet. Sosyal medya yönetimi, Instagram ve Google reklamları, SEO, grafik tasarım ve web sitesi süreçlerini Türkiye'nin her yerindeki firmalar için uzaktan kesintisiz yürütüyorum; tanıtım filmi ve ürün çekimleri için de yerinde çekim desteği veriyorum.",
  },
];

export const SEO_SERVICE_OFFERS = [
  {
    name: "Sosyal Medya Yönetimi & Instagram Reklamları",
    description:
      "Instagram ve Facebook reklam verme, düzenli sosyal medya yönetimi, ürün satışı ve marka bilinirliği reklamları, rakip analizi ve bütçe yönetimi.",
  },
  {
    name: "Google Reklamları (Google Ads) & SEO Hizmeti",
    description:
      "Google reklam verme, Google'da ilk sırada çıkma çalışmaları, SEO optimizasyonu ve Google Haritalar görünürlüğü.",
  },
  {
    name: "Ürün Fotoğraf Çekimi, Video & Tanıtım Filmi",
    description:
      "Ürün fotoğraf ve video çekimi, kurumsal firma ve fabrika tanıtım filmi, Instagram Reels çekimi ve 3D ürün animasyonu.",
  },
  {
    name: "Grafik Tasarım, Kurumsal Kimlik & Baskı Tasarımı",
    description:
      "Logo tasarımı, kurumsal kimlik, katalog, broşür, afiş, kartvizit, ambalaj tasarımı ve matbaaya hazır teslim.",
  },
  {
    name: "Kurumsal Web Sitesi, E-Ticaret & Yapay Zekâ Otomasyon",
    description:
      "Hızlı firma web sitesi yaptırma, e-ticaret sitesi kurulumu, müşteri takip sistemi ve iş hızlandıran yapay zekâ çözümleri.",
  },
  {
    name: "Rakip Analizi & Reklam Bütçe Raporlama",
    description:
      "İstatistik temelli rakip ve müşteri analizi, reklam bütçesinin verimli kullanılması ve anlaşılır aylık sonuç raporları.",
  },
];
