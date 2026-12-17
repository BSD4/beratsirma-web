export const SITE = {
  name: "Berat Sırma",
  brandDot: ".",
  roleBadge: "DİJİTAL PAZARLAMA · GOOGLE ADS & SEO · TASARIM · PRODÜKSİYON",
  roleTitle: "Dijital Pazarlama, Reklam, Tasarım ve Web Yönetimi",
  description:
    "Firmalar için sosyal medya reklam yönetimi, Google Ads & SEO, video/fotoğraf çekimi, tanıtım filmi, grafik tasarım, baskı materyalleri, kurumsal kimlik ve web sitesi hizmetlerini tek elden sunuyorum.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.beratsirma.com.tr",
  email: "berat@beratsirma.com.tr",
  phoneDisplay: "0539 731 5397",
  phoneRaw: "+905397315397",
  whatsappUrl:
    "https://wa.me/905397315397?text=Merhaba%20Berat%20Bey%2C%20firmam%C4%B1z%20i%C3%A7in%20dijital%20pazarlama%2C%20reklam%20ve%20tasar%C4%B1m%20hizmetleriniz%20hakk%C4%B1nda%20g%C3%B6r%C3%BC%C5%9Fmek%20isteriz.",
  instagramUrl: "https://www.instagram.com/beratsirma.com.tr/",
  instagramHandle: "@beratsirma.com.tr",
  facebookUrl: "",
  location: "Türkiye · Uzaktan & Yerinde Çekim / Yönetim",
  navLinks: [
    { label: "Hizmetlerimiz", href: "/#hizmetler" },
    { label: "Neden Biz?", href: "/#cozumler" },
    { label: "Referanslar", href: "/#referanslar" },
    { label: "Portfolyo", href: "/#calismalar" },
    { label: "Hakkımda", href: "/#hakkimda" },
  ],
};

export interface HeroServiceRow {
  code: string;
  title: string;
  shortDesc: string;
  anchor: string;
}

export const HERO_SERVICES: HeroServiceRow[] = [
  {
    code: "01",
    title: "Sosyal Medya & Reklam Yönetimi",
    shortDesc: "Instagram/Facebook reklamları, ürün satışı, bilinirlik, bütçe yönetimi ve rakip analizi.",
    anchor: "#hizmet-sosyal-medya",
  },
  {
    code: "02",
    title: "Google Ads & SEO (Google Görünürlüğü)",
    shortDesc: "Google reklamları ve arama motoru optimizasyonu (SEO) ile ilk sıralarda çıkma.",
    anchor: "#hizmet-google-seo",
  },
  {
    code: "03",
    title: "Video, Animasyon & Fotoğraf Çekimi",
    shortDesc: "Ürün fotoğraf ve video çekimi, kurumsal tanıtım filmi, Reels ve reklam animasyonları.",
    anchor: "#hizmet-produksiyon",
  },
  {
    code: "04",
    title: "Grafik Tasarım, Baskı & Kurumsal Kimlik",
    shortDesc: "Logo, kurumsal kimlik, katalog, broşür, ambalaj tasarımı ve baskıya hazır teslim.",
    anchor: "#hizmet-grafik-baski",
  },
  {
    code: "05",
    title: "Web Sitesi, E-Ticaret & AI Otomasyon",
    shortDesc: "Hızlı kurumsal web sitesi, e-ticaret altyapısı, CRM ve iş hızlandıran dijital sistemler.",
    anchor: "#hizmet-web-ai",
  },
  {
    code: "06",
    title: "Veri Analitiği & Bütçe Raporlama",
    shortDesc: "İstatistik temelli rakip analizi, doğru kitleye ulaşma ve şeffaf reklam geri dönüş takibi.",
    anchor: "#hizmet-veri",
  },
];

export interface ProblemSolution {
  code: string;
  problemTitle: string;
  problemDesc: string;
  solutionTitle: string;
  solutionDesc: string;
}

export const PROBLEM_SOLUTIONS: ProblemSolution[] = [
  {
    code: "01",
    problemTitle: "“Reklam veriyoruz ama doğru müşteriye ulaşmıyor, bütçe boşa gidiyor.”",
    problemDesc:
      "Yanlış hedefleme ve analiz yapılmadan açılan reklamlar paranızı tüketir ama telefon, teklif ya da satış getirmez.",
    solutionTitle: "Rakip analizi ve doğru bütçe yönetimiyle gerçek müşteri",
    solutionDesc:
      "Rakiplerinizi inceleyip ürün veya hizmetinizi gerçekten satın alacak kitleye ulaştırıyor, her kuruşun geri dönüşünü net raporlarla takip ediyorum.",
  },
  {
    code: "02",
    problemTitle: "“Fotoğrafçı ayrı, grafiker ayrı, reklamcı ayrı, webci ayrı; yetişemiyoruz.”",
    problemDesc:
      "Her iş için farklı kişi veya ajansla uğraşmak hem zaman kaybettiriyor hem de firmanızın görüntüsünü tutarsız hale getiriyor.",
    solutionTitle: "Tasarım, çekim, reklam, baskı ve web tek muhatapta",
    solutionDesc:
      "Ürün çekiminden kataloğa, Instagram reklamından Google Ads ve web sitenize kadar her şey aynı elden, birbiriyle uyumlu ve hızlı ilerler.",
  },
  {
    code: "03",
    problemTitle: "“Google’da arandığımızda çıkmıyoruz, sosyal medyamız güven vermiyor.”",
    problemDesc:
      "Müşteriler karar vermeden önce firmanızı Google’da ve Instagram’da araştırır. Eksik veya amatör görünüm doğrudan müşteri kaybettirir.",
    solutionTitle: "Google’da görünürlük + kurumsal ve profesyonel vitrin",
    solutionDesc:
      "Google Ads ve SEO ile aramalarda öne çıkmanızı sağlarken; kurumsal kimlik, tanıtım filmi ve düzenli sosyal medya ile firmanıza güven kazandırıyorum.",
  },
];

export interface ServiceDetail {
  name: string;
  desc: string;
}

export interface ServiceCard {
  id: string;
  number: string;
  tag: string;
  title: string;
  plainSummary: string;
  items: ServiceDetail[];
  companyBenefit: string;
  contactTopic: string;
}

export const SERVICES: ServiceCard[] = [
  {
    id: "hizmet-sosyal-medya",
    number: "01",
    tag: "DİJİTAL PAZARLAMA & META ADS",
    title: "Sosyal Medya Reklam Yönetimi ve Stratejisi",
    plainSummary:
      "Instagram ve Facebook’ta ürün satışı ve marka bilinirliği için reklamlarınızı planlıyor, rakip firmaları analiz ederek hizmetinizin doğru kullanıcıya ulaşmasını sağlıyorum.",
    items: [
      {
        name: "Ürün Satışı & Teklif Reklamları",
        desc: "Doğrudan mesaj, WhatsApp, form veya e-ticaret satışı getiren kampanya kurulumu.",
      },
      {
        name: "Marka Bilinirliği Reklamları",
        desc: "Firmanızın sektöründe ve hedef bölgesinde daha fazla kişi tarafından tanınması.",
      },
      {
        name: "Bütçe Yönetimi & Optimizasyon",
        desc: "Reklam bütçenizin en çok sonuç getiren içeriklere aktarılması ve maliyetlerin düşürülmesi.",
      },
      {
        name: "Rakip Analizi & Doğru Hedef Kitle",
        desc: "Rakiplerinizin reklamlarını analiz edip ürününüzü gerçek alıcı kitlesine ulaştırma.",
      },
    ],
    companyBenefit:
      "Rastgele reklam vermek yerine bütçenizi koruyarak düzenli müşteri talebi ve satış elde edersiniz.",
    contactTopic: "Sosyal Medya & Reklam Yönetimi",
  },
  {
    id: "hizmet-google-seo",
    number: "02",
    tag: "GOOGLE GÖRÜNÜRLÜĞÜ",
    title: "Google Ads ve Arama Motoru Optimizasyonu (SEO)",
    plainSummary:
      "Müşterileriniz ürününüzü veya hizmetinizi Google’da aradığında karşısına rakipleriniz değil, sizin firmanızın çıkması için reklam ve SEO çalışmalarını yönetiyorum.",
    items: [
      {
        name: "Google Ads Yönetimi",
        desc: "Arama ağı, alışveriş ve görüntülü reklamlarla tam satın alma anındaki müşterilere ulaşma.",
      },
      {
        name: "Arama Motoru Optimizasyonu (SEO)",
        desc: "Web sitenizin Google’da reklamsız (organik) olarak üst sıralarda yer alması için teknik ve içerik düzenlemeleri.",
      },
      {
        name: "Google İşletme & Harita Görünürlüğü",
        desc: "Firmanızın Google Haritalar ve yerel aramalarda eksiksiz ve güvenilir görünmesi.",
      },
      {
        name: "Anahtar Kelime & Dönüşüm Takibi",
        desc: "Hangi aramadan kaç telefon veya teklif geldiğinin net ölçümü.",
      },
    ],
    companyBenefit:
      "Sizi zaten arayan, satın almaya hazır müşterileri doğrudan firmanıza çekersiniz.",
    contactTopic: "Google Ads & SEO",
  },
  {
    id: "hizmet-produksiyon",
    number: "03",
    tag: "ÇEKİM & MEDYA PRODÜKSİYONU",
    title: "Fotoğraf, Video, Animasyon ve Tanıtım Filmi",
    plainSummary:
      "Ürünlerinizi, fabrikanızı, mağazanızı ve hizmet kalitenizi en etkileyici şekilde göstermek için profesyonel fotoğraf, video çekimi ve animasyon üretimi yapıyorum.",
    items: [
      {
        name: "Ürün Fotoğraf ve Video Çekimi",
        desc: "E-ticaret, katalog, web sitesi ve reklamlar için temiz ve satış getiren ürün çekimleri.",
      },
      {
        name: "Kurumsal Tanıtım Filmi",
        desc: "Firmanızın üretim gücünü, çalışma alanını ve profesyonelliğini anlatan tanıtım filmleri.",
      },
      {
        name: "Sosyal Medya Video & Reels",
        desc: "Instagram, TikTok ve YouTube Shorts için dikkat çeken, akıcı kısa video prodüksiyonları.",
      },
      {
        name: "Animasyon & Hareketli Reklam",
        desc: "Ürün veya hizmet özelliklerini sade ve akılda kalıcı şekilde anlatan animasyon videoları.",
      },
    ],
    companyBenefit:
      "Müşterileriniz kalitenizi uzun yazılar okumadan, ilk birkaç saniyede gözleriyle görür.",
    contactTopic: "Fotoğraf, Video & Tanıtım Filmi",
  },
  {
    id: "hizmet-grafik-baski",
    number: "04",
    tag: "TASARIM & MATBAA HAZIRLIĞI",
    title: "Grafik Tasarım, Baskı Materyalleri ve Kurumsal Kimlik",
    plainSummary:
      "Firmanızın hem dijitalde hem matbaada ihtiyaç duyduğu tüm tasarımları sıfırdan hazırlıyor, baskı hataları olmadan matbaaya hazır biçimde teslim ediyorum.",
    items: [
      {
        name: "Kurumsal Kimlik Tasarımı",
        desc: "Logo, kartvizit, antetli kâğıt, cepli dosya, fatura/teklif şablonu ve marka kullanım rehberi.",
      },
      {
        name: "Baskı Materyalleri Tasarımı",
        desc: "Ürün kataloğu, broşür, el ilanı, afiş, ambalaj/kutu, araç giydirme ve fuar stand görselleri.",
      },
      {
        name: "Baskıya Hazır Teslimat",
        desc: "Renk modu (CMYK), kesim payı ve yüksek çözünürlük ayarlarıyla doğrudan matbaaya verilecek dosyalar.",
      },
      {
        name: "Dijital & Sosyal Medya Tasarımları",
        desc: "Kampanya afişleri, düzenli gönderi/hikâye tasarımları ve reklam görselleri.",
      },
    ],
    companyBenefit:
      "Matbaa ve tasarım süreçleriyle uğraşmadan her mecrada güçlü ve tutarlı bir kurumsal duruş kazanırsınız.",
    contactTopic: "Grafik Tasarım, Baskı & Kurumsal Kimlik",
  },
  {
    id: "hizmet-web-ai",
    number: "05",
    tag: "WEB & DİJİTAL ALTYAPI",
    title: "Web Sitesi, E-Ticaret ve Yapay Zekâ Otomasyon",
    plainSummary:
      "Google ve reklamlarla uyumlu, mobilde hızlı açılan modern web siteleri kuruyor; şirket içi tekrarlı işleri hızlandıran dijital sistemler ve otomasyonlar geliştiriyorum.",
    items: [
      {
        name: "Kurumsal Web Sitesi",
        desc: "Firmanızı anlaşılır biçimde anlatan, hızlı açılan, SEO uyumlu ve iletişim formlu web siteleri.",
      },
      {
        name: "E-Ticaret & Ürün Vitrini",
        desc: "Online satış yapan firmalar için kullanıcı dostu mağaza kurulumu ve dönüşüm iyileştirmesi.",
      },
      {
        name: "CRM & Müşteri Takibi",
        desc: "Gelen müşteri taleplerinin tek yerde toplanıp düzenli takip edilmesi.",
      },
      {
        name: "Yapay Zekâ & Süreç Otomasyonu",
        desc: "İçerik, raporlama ve müşteri iletişiminde ekibinize zaman kazandıran akıllı otomasyonlar.",
      },
    ],
    companyBenefit:
      "7/24 çalışan profesyonel bir dijital vitrine sahip olur, iş süreçlerinizde hız kazanırsınız.",
    contactTopic: "Web Sitesi, E-Ticaret & Otomasyon",
  },
  {
    id: "hizmet-veri",
    number: "06",
    tag: "İSTATİSTİK & DANIŞMANLIK",
    title: "Veri Analitiği, Rakip Analizi ve Büyüme Planı",
    plainSummary:
      "İstatistik temelli yaklaşımımla reklam, web ve satış verilerinizi sade raporlara dönüştürüyor; hangi çalışmanın gerçekten para kazandırdığını net biçimde gösteriyorum.",
    items: [
      {
        name: "Pazar & Rakip Analizi",
        desc: "Sektörünüzdeki rakiplerin fiyat, reklam ve iletişim hamlelerinin incelenmesi.",
      },
      {
        name: "Anlaşılır Aylık Performans Raporu",
        desc: "Harcanan reklam bütçesi, gelen telefon/form sayısı ve geri dönüş oranlarının net özeti.",
      },
      {
        name: "Bütçe & Satış Verimliliği",
        desc: "Gereksiz harcamaların kesilip yüksek kârlı ürün ve kampanyalara odaklanılması.",
      },
      {
        name: "İş Geliştirme Danışmanlığı",
        desc: "Firmanız için adım adım uygulanabilir 3 aylık ve yıllık dijital büyüme planı.",
      },
    ],
    companyBenefit:
      "Paranızın nereye gittiğini ve karşılığında ne kazandığınızı her ay kuruşu kuruşuna görürsünüz.",
    contactTopic: "Veri Analitiği & Büyüme Danışmanlığı",
  },
];

export interface BusinessModel {
  id: string;
  code: string;
  tag: string;
  title: string;
  idealFor: string;
  description: string;
  highlights: string[];
  recommendedGoal: string;
  featured?: boolean;
}

export const BUSINESS_MODELS: BusinessModel[] = [
  {
    id: "aylik-yonetim",
    code: "01",
    tag: "EN ÇOK TERCİH EDİLEN",
    title: "Aylık Düzenli Yönetim (Dış Kaynaklı Departman)",
    idealFor:
      "Reklam, sosyal medya, tasarım, Google Ads ve raporlamasını her ay düzenli ve profesyonelce yönettirmek isteyen firmalar",
    description:
      "Şirket içinde ayrı ayrı personel alma maliyeti olmadan tüm dijital pazarlama ve büyüme çalışmalarınızı her ay düzenli olarak ben yönetiyorum.",
    highlights: [
      "Sosyal medya + Google Ads + tasarım ve düzenli içerik yönetimi",
      "Her ay net rakamlarla şeffaf performans raporu",
      "Tek muhatapla hızlı iletişim ve esnek planlama",
    ],
    recommendedGoal: "Aylık Düzenli Yönetim",
    featured: true,
  },
  {
    id: "proje-bazli",
    code: "02",
    tag: "TEK SEFERLİK / ANAHTAR TESLİM",
    title: "Proje Bazlı Çalışma",
    idealFor:
      "Belirli bir ihtiyacını (web sitesi, katalog/baskı, kurumsal kimlik, ürün çekimi, tanıtım filmi) tek seferde yaptırmak isteyen firmalar",
    description:
      "Kapsamı, maliyeti ve teslim tarihi baştan netleştirilmiş işleri eksiksiz hazırlayıp kullanıma / baskıya hazır teslim ediyorum.",
    highlights: [
      "Web sitesi, kurumsal kimlik, katalog veya tanıtım filmi üretimi",
      "Net teslim tarihi ve sürprizsiz bütçe",
      "Baskıya ve yayına eksiksiz hazır dosyalar",
    ],
    recommendedGoal: "Proje Bazlı Çalışma",
  },
  {
    id: "danismanlik",
    code: "03",
    tag: "STRATEJİ & DENETİM",
    title: "Danışmanlık ve Part-Time İş Ortaklığı",
    idealFor:
      "Kendi ekibi veya çalıştığı ajansı olup doğru yönlendirme, bütçe kontrolü ve büyüme planı arayan işletmeler",
    description:
      "Mevcut reklam hesaplarınızı, web sitenizi ve pazarlama harcamalarınızı denetleyip ekibinize doğru stratejiyi kuruyor, düzenli toplantılarla sonuçları takip ediyorum.",
    highlights: [
      "Mevcut reklam bütçesi ve performans denetimi",
      "Rakip analizi ve 90 günlük büyüme yol haritası",
      "Yönetim ve şirket içi ekibe birebir yönlendirme",
    ],
    recommendedGoal: "Danışmanlık / Part-Time İş Ortaklığı",
  },
];

export type ProjectCategory =
  | "Tümü"
  | "B2B & Sanayi"
  | "Sigorta & Hizmet"
  | "Otomotiv & Marka"
  | "E-Ticaret & Ürün"
  | "Video & Reels";

export interface ProjectItem {
  slug: string;
  title: string;
  client: string;
  sector: string;
  category: Exclude<ProjectCategory, "Tümü">;
  year: string;
  image: string;
  summary: string;
  challenge: string;
  strategy: string;
  execution: string[];
  impact: string;
  externalUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "raex-endustriyel-konumlandirma",
    title: "Sanayi Ürünü İçin B2B Reklam & Katalog Tasarımı",
    client: "Telefoncular · Raex Certified Partner",
    sector: "Sanayi & Çelik",
    category: "B2B & Sanayi",
    year: "2025",
    image: "/projects/raex-endustriyel.jpg",
    summary:
      "Ağır sanayi aşınma plakası için teknik faydaları satın alma yöneticilerine ilk bakışta anlatan kurumsal reklam ve tanıtım görseli.",
    challenge:
      "Teknik sanayi ürünlerinin dijitalde sıradan görseller arasında kaybolması ve kalitesinin yeterince vurgulanamaması.",
    strategy:
      "Ürünün sahadaki gücünü net bir görselle birleştirip teknik avantajları 3 sade maddede (TR/EN) göstermek.",
    execution: [
      "Satın alma karar vericilerine yönelik net fayda başlıkları",
      "Sertifikalı partner logosu ve kurumsal marka yerleşimi",
      "LinkedIn, katalog ve reklam kanallarına uygun tasarım",
    ],
    impact:
      "Sanayi sektöründe rakiplerden ayrışan, kurumsal güven ve teklif talebi algısını güçlendiren profesyonel görünüm.",
  },
  {
    slug: "erdeger-sigorta-donusum-kampanyasi",
    title: "Teklif ve Müşteri Getiren Sigorta Reklam Görseli",
    client: "Erdeğer Sigorta",
    sector: "Sigorta & Hizmet",
    category: "Sigorta & Hizmet",
    year: "2025",
    image: "/projects/erdeger-sigorta-saglik.jpg",
    summary:
      "Sağlık poliçesindeki %50 indirim fırsatını sade ve dikkat çekici biçimde anlatan, doğrudan teklif almaya yönlendiren sosyal medya reklamı.",
    challenge:
      "Kullanıcıların sigorta reklamlarını okumadan geçmesi ve reklam tıklamalarının teklife dönmemesi.",
    strategy:
      "Karmaşık metin yerine tek bakışta okunan güçlü başlık ve yüksek kontrastlı görselle dikkat çekmek.",
    execution: [
      "Instagram ve Facebook reklam akışına özel yüksek kontrastlı tasarım",
      "İndirim fırsatını ve güven mesajını öne çıkaran sade yerleşim",
      "Teklif formuna ve telefona yönlendiren kampanya kurgusu",
    ],
    impact:
      "Reklam akışında hızlı dikkat yakalama ve doğrudan müşteri talebine uygun net sunum.",
  },
  {
    slug: "cz-yerli-uretim-eticaret-kampanyasi",
    title: "E-Ticaret Ürünü İçin Satış Odaklı Reklam Tasarımı",
    client: "ÇZ · Yerli Üretim",
    sector: "E-Ticaret & Ürün",
    category: "E-Ticaret & Ürün",
    year: "2025",
    image: "/projects/cz-yerli-uretim.jpg",
    summary:
      "Ürünün yerli üretim oluşunu, numara aralığını, renk ve teker özelliğini alıcıya tek karede gösteren satış reklamı.",
    challenge:
      "Online satış reklamlarında müşterinin sorduğu temel ürün bilgilerini saniyeler içinde göstermek.",
    strategy:
      "Ürünü büyük ve canlı gösterip alt şeritte 3 temel satın alma kriterini net biçimde listelemek.",
    execution: [
      "Dikkat çeken dinamik ürün sunumu",
      "Alıcının merak ettiği 3 temel teknik özellik şeridi",
      "Sosyal medya reklamı ve pazaryeri banner uyarlaması",
    ],
    impact:
      "Ürün tıklamalarını ve satın alma niyetini destekleyen sade, anlaşılır satış görseli.",
  },
  {
    slug: "ford-kuga-lansman-kreatif-sistemi",
    title: "Otomotiv Marka Bilinirliği & Kampanya Çekimi",
    client: "Erdeğer Otomotiv · Ford",
    sector: "Otomotiv",
    category: "Otomotiv & Marka",
    year: "2025",
    image: "/projects/ford-kuga-kampanya.jpg",
    summary:
      "Standart showroom fotoğrafları yerine doğal atmosfer ve yüksek görsel kaliteyle marka prestijini yükselten kampanya çalışması.",
    challenge:
      "Birbirine benzeyen bayi paylaşımlarının kullanıcı ilgisini çekmemesi.",
    strategy:
      "Gereksiz yazı kalabalığı olmadan, kaliteli fotoğraf ve renk düzenlemesiyle ilk bakışta durduran görsel sunmak.",
    execution: [
      "Kampanya görsel yönetimi ve renk/kadraj düzenlemesi",
      "Instagram, Facebook ve reklam formatlarına uygun teslim",
      "Kurumsal bayi vitrininde ulusal marka standardı",
    ],
    impact:
      "Markanın dijital kanallarında prestiji ve etkileşimi artıran kaliteli görünüm.",
  },
  {
    slug: "ford-yetkili-servis-guven-iletisimi",
    title: "Yetkili Servis & Müşteri Bağlılığı Reklam Çalışması",
    client: "Ford Erdeğer Yetkili Servis",
    sector: "Otomotiv & Servis",
    category: "Sigorta & Hizmet",
    year: "2025",
    image: "/projects/ford-yetkili-servis.jpg",
    summary:
      "Mevcut araç sahiplerini periyodik bakım ve yetkili servis hizmetine yönlendiren, güven odaklı sosyal medya ve reklam tasarımı.",
    challenge:
      "Yetkili servis uzmanlığını müşteriye kısa ve inandırıcı bir görselle anlatmak.",
    strategy:
      "Servis atölyesi ile güvenli yolculuğu tek karede birleştiren anlaşılır görsel anlatım.",
    execution: [
      "İkiye bölünmüş sahne (öncesi/sonrası hissi) görsel kurgusu",
      "Net hizmet mesajı ve marka logosu yerleşimi",
      "Mevcut müşterilere yönelik yeniden hedefleme (remarketing) görseli",
    ],
    impact:
      "Servis randevusu ve bakım farkındalığını destekleyen güven verici kurumsal iletişim.",
  },
  {
    slug: "renault-clio-editoryal-seri",
    title: "Sosyal Medya İçin Modern Konsept Tasarım Serisi",
    client: "Erdeğer Otomotiv · Renault",
    sector: "Otomotiv",
    category: "Otomotiv & Marka",
    year: "2025",
    image: "/projects/renault-clio-grid.jpg",
    summary:
      "Sosyal medya profilinde kurumsal bütünlük ve modern görünüm sağlayan geometrik çizgi tabanlı seri tasarımı.",
    challenge:
      "Farklı kampanyalarda dağılmayan, tekrarlanabilir ve dikkat çeken bir görsel şablon oluşturmak.",
    strategy:
      "Dinamik araç görselini yalın beyaz çizgilerle çerçeveleyerek markaya özgü bir seri dili kurmak.",
    execution: [
      "Gönderi, hikâye ve reklam için uyarlanabilir seri şablonu",
      "Temiz, göz yormayan modern kompozisyon",
      "Profil bütünlüğünü koruyan kurumsal estetik",
    ],
    impact:
      "Sosyal medya hesabında düzenli, akılda kalıcı ve profesyonel marka görünümü.",
  },
  {
    slug: "erdeger-otomotiv-reels-video-serisi",
    title: "Tanıtım Videoları & Instagram Reels Prodüksiyonu",
    client: "Erdeğer Otomotiv",
    sector: "Otomotiv & Video",
    category: "Video & Reels",
    year: "2025",
    image: "/projects/renault-editoryal.jpg",
    summary:
      "Yeni araç modellerini ve showroom kampanyalarını yüksek tempolu kısa videolarla tanıtan Instagram Reels prodüksiyon serisi.",
    challenge:
      "Kısa video akışında izleyiciyi ilk 2 saniyede yakalayıp sonuna kadar izletmek.",
    strategy:
      "Güçlü açılış karesi, akıcı kurgu ritmi ve dikey ekran (9:16) dinamiklerine uygun çekim/kurgu.",
    execution: [
      "Ford Capri ve güncel modeller için dinamik Reels kurguları",
      "Organik izlenme ve reklam kullanımına uygun dikey video teslimi",
      "Müzik, tempo ve ürün vurgusunu birleştiren video montajı",
    ],
    impact:
      "Yüksek izlenme süreleri ve güçlü bölgesel/ulusal marka bilinirliği.",
    externalUrl: "https://www.instagram.com/erdegerotomotiv/reel/DM-_U-vib7k/",
  },
  {
    slug: "erdeger-sigorta-aile-guvencesi",
    title: "4 Hizmeti Tek Görselde Anlatan Sigorta Tasarımı",
    client: "Erdeğer Sigorta",
    sector: "Sigorta & Hizmet",
    category: "Sigorta & Hizmet",
    year: "2025",
    image: "/projects/erdeger-sigorta-aile.jpg",
    summary:
      "Trafik, kasko, konut ve sağlık sigortası hizmetlerini tek bir sıcak ve kolay anlaşılır görselde toplayan reklam çalışması.",
    challenge:
      "Dört ayrı sigorta hizmetini müşteriyi sıkmadan tek afişte anlaşılır biçimde sunmak.",
    strategy:
      "Aile ve tamamlanan yapboz parçası fikriyle tüm branşları 3 saniyede okunan sade bir liste halinde vermek.",
    execution: [
      "4 ana sigorta hizmeti için ikonlu özet yerleşim",
      "Doğrudan telefon numarası ve web sitesi yönlendirmesi",
      "Sosyal medya ve baskı/broşür kullanımına uygun tasarım",
    ],
    impact:
      "Müşterilerin firmanın sunduğu tüm sigorta hizmetlerini tek bakışta görmesini sağlayan net iletişim.",
  },
];

export const REELS_LINKS = [
  {
    title: "Yeni Ford Capri — Elektrikli Performans Reels",
    url: "https://www.instagram.com/erdegerotomotiv/reel/DM-_U-vib7k/",
  },
  {
    title: "Model Tanıtım & Dinamik Sürüş Videosu",
    url: "https://www.instagram.com/erdegerotomotiv/reel/DNhuYweiQq3/",
  },
  {
    title: "Showroom & Kampanya Tanıtım Videosu",
    url: "https://www.instagram.com/erdegerotomotiv/reel/DbJQqEyiUQ_/",
  },
  {
    title: "Marka Bilinirliği & Lansman Reels",
    url: "https://www.instagram.com/erdegerotomotiv/reel/DWCZadwAkcI/",
  },
];

export const CONTACT_TOPICS = [
  "Sosyal Medya & Reklam Yönetimi",
  "Google Ads & SEO",
  "Fotoğraf, Video & Tanıtım Filmi",
  "Grafik Tasarım, Baskı & Kurumsal Kimlik",
  "Web Sitesi, E-Ticaret & Otomasyon",
  "Veri Analitiği & Büyüme Danışmanlığı",
];
