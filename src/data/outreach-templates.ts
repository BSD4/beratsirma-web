import type {
  OutreachCity,
  OutreachSettings,
  OutreachStatus,
  OutreachTemplate,
} from "@/types/outreach";

export const DEFAULT_OUTREACH_SETTINGS: OutreachSettings = {
  senderName: "Berat Sırma",
  replyTo: "sirma_berat@hotmail.com",
  dailyLimit: 20,
  followUpDays: 3,
};

export const OUTREACH_STATUS_META: Record<
  OutreachStatus,
  { label: string; badgeClass: string }
> = {
  sent: {
    label: "Gönderildi",
    badgeClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  },
  followup_sent: {
    label: "Takip Atıldı",
    badgeClass: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  },
  replied: {
    label: "Yanıt Geldi",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  meeting: {
    label: "Görüşme",
    badgeClass: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  },
  won: {
    label: "Müşteri Oldu",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  not_interested: {
    label: "İlgilenmiyor",
    badgeClass: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
  },
};

export const DEFAULT_OUTREACH_TEMPLATES: OutreachTemplate[] = [
  {
    id: "sanayi",
    name: "1. Sanayi, Makine, CNC & Metal İmalat",
    shortName: "Sanayi & Makine",
    sectorTag: "Sanayi / OSB",
    regionHint: "Gebze OSB, İMES, Dilovası, GEPOSB, Yalova Makine OSB, İzmit Sanayi",
    servicesSummary:
      "Fabrika tanıtım filmi · Sosyal medya & reklam · E-katalog · Google Ads & SEO · Web sitesi",
    utmCampaign: "ky_sanayi",
    subject: "{{Firma Adı}} — dijital vitrin, sosyal medya ve Google görünürlüğü",
    body: `{{Hitap}},

{{Firma Adı}}'nın üretim ve faaliyet alanını inceledim. {{Şehir}} bölgesinde sahada çok güçlü üretim yapan firmaların büyük bir kısmı, dijital vitrinleri (sosyal medya, Google sıralaması, ürün/fabrika videoları ve katalogları) aynı güçte olmadığı için potansiyel yurt içi ve yurt dışı alıcıları rakiplerine kaptırabiliyor.

{{Özel Not}}

Ben Berat Sırma. {{Şehir}} ve çevresindeki KOBİ'lere yerinde çekim ve yüz yüze destekle; fabrika/üretim tanıtım filmleri, düzenli sosyal medya yönetimi ve reklamları, baskıya ve dijitale hazır e-kataloglar, Google Ads & SEO çalışmaları ve hızlı kurumsal web sitelerini tek elden sunuyorum.

Daha önce CNC Hospital, Atiker Weld, Adus Robweld, Ressam Metal ve Linda Machine gibi sanayi ve makine markalarıyla çalıştım. Seçili işlerimi buradan inceleyebilirsiniz:
https://www.beratsirma.com.tr/projeler?utm_source=email&utm_medium=b2b&utm_campaign=ky_sanayi

Uygun olduğunuz bir gün 10 dakikalık kısa bir görüşmede (veya dilerseniz tesisinizde kahve eşliğinde) {{Firma Adı}} için neler yapabileceğimizi paylaşmak isterim. Bu maile kısa bir yanıt dönmeniz yeterli.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "insaat",
    name: "2. İnşaat, Yapı Malzemeleri & Enerji",
    shortName: "İnşaat & Yapı",
    sectorTag: "İnşaat / Enerji",
    regionHint: "Başiskele, Kartepe, İzmit, Gebze, Yalova Merkez & Çiftlikköy",
    servicesSummary:
      "Sosyal medya & lead reklamları · Proje/drone tanıtım filmi · Katalog/broşür · Google Ads & Web",
    utmCampaign: "ky_insaat",
    subject: "{{Firma Adı}} projeleri için sosyal medya, çekim ve dijital reklam",
    body: `{{Hitap}},

{{Firma Adı}}'nın {{Şehir}} bölgesindeki çalışmalarını inceledim. İnşaat ve yapı sektöründe hem alıcıların hem de kurumsal müşterilerin güvenini kazanmanın en hızlı yolu; projeleri güçlü fotoğraf/video çekimleri, düzenli sosyal medya yönetimi ve doğru hedeflenmiş Instagram & Google reklamlarıyla vitrine çıkarmak oluyor.

{{Özel Not}}

Ben Berat Sırma. {{Şehir}} hattında yerinde çekim avantajıyla; sosyal medya yönetimi ve potansiyel müşteri (lead) reklamları, proje/şantiye tanıtım videoları, baskıya hazır proje katalog ve broşürleri ile hızlı kurumsal web sitelerini tek muhatap olarak yürütüyorum.

Beyruha İnşaat, Özoğulları İnşaat, Pınarbaşı Hafriyat ve Şarlak Yapı & Enerji gibi sektör markalarıyla yaptığım çalışmalardan örnekleri buradan görebilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_insaat

Uygun olduğunuz bir gün 10 dakikalık kısa bir ön görüşmede {{Firma Adı}}'nın mevcut veya yeni projeleri için neler kurgulayabileceğimizi konuşmak isterim. Bu maile yanıt dönmeniz veya WhatsApp'tan yazmanız yeterli.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "otomotiv",
    name: "3. Otomotiv, Servis, Galeri & Yedek Parça",
    shortName: "Otomotiv & Servis",
    sectorTag: "Otomotiv",
    regionHint: "İzmit, Gebze, Yalova oto sanayiler, galeriler, servisler & yedek parça",
    servicesSummary:
      "Dinamik Reels & araç çekimi · Sosyal medya & Meta/Google lokal reklam · Kampanya tasarımları",
    utmCampaign: "ky_otomotiv",
    subject: "{{Firma Adı}} için otomotiv Reels, sosyal medya ve Google reklamları",
    body: `{{Hitap}},

{{Firma Adı}}'nın dijital kanallarını inceledim. Otomotiv, servis ve yedek parça tarafında müşterilerin büyük kısmı karar vermeden önce hem Google'da arama yapıyor hem de firmanın Instagram sayfasındaki gerçek araç/servis videolarına bakıyor.

{{Özel Not}}

Ben Berat Sırma. {{Şehir}} bölgesinde yerinde çekim yaparak; dikkat çeken araç ve servis Reels videoları, düzenli sosyal medya yönetimi, doğrudan telefon ve WhatsApp talebi getiren Instagram & Google reklamları ile kampanya tasarımlarını tek elden yönetiyorum.

Erdeğer Otomotiv (Renault, Dacia, Ford, Renew) ve Efay Otomotiv başta olmak üzere otomotiv tarafında ürettiğim video ve reklam işlerini buradan inceleyebilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_otomotiv

Dilerseniz {{Firma Adı}} için 10 dakikalık kısa bir görüşmede hem rakiplerinize göre yakalayabileceğiniz fırsatları hem de çalışma modelimi paylaşayım. Bu maile kısa bir yanıt dönmeniz yeterli.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "denizcilik",
    name: "4. Denizcilik, Tersane, Küçük Tekne Üreticileri & Lojistik",
    shortName: "Denizcilik & Tekne",
    sectorTag: "Denizcilik / Altınova",
    regionHint: "Yalova Altınova tersaneler, küçük tekne/fiber üreticileri, Körfez & Derince",
    servicesSummary:
      "Sosyal medya & reklam · Tekne/tesis tanıtım filmi · Çok dilli web · E-katalog · Google görünürlüğü",
    utmCampaign: "ky_denizcilik",
    subject: "{{Firma Adı}} için tekne/tesis çekimi, sosyal medya ve dijital vitrin",
    body: `{{Hitap}},

{{Firma Adı}}'nın denizcilik alanındaki çalışmalarını inceledim. Özellikle {{Şehir}} hattında küçük tekne üreticilerinden tersane ve denizcilik/lojistik firmalarına kadar birçok güçlü işletme, üretim kalitesini sosyal medyada, videolarda ve Google'da yeterince görünür kılamadığı için hem yurt içi hem yurt dışı alıcılara ulaşmakta fırsat kaçırabiliyor.

{{Özel Not}}

Ben Berat Sırma. Bölgenizde yerinde çekim imkânıyla; tekne, ürün ve tesis tanıtım filmleri, düzenli sosyal medya yönetimi ve hedefe yönelik Instagram/Google reklamları, dijital e-kataloglar ve çok dilli hızlı kurumsal web sitelerini tek elden hazırlıyorum.

Sanayi ve kurumsal markalarla yürüttüğüm 1000'in üzerindeki video, tasarım ve web çalışmasından seçkileri buradan inceleyebilirsiniz:
https://www.beratsirma.com.tr/projeler?utm_source=email&utm_medium=b2b&utm_campaign=ky_denizcilik

Uygun olduğunuz bir gün 10 dakikalık kısa bir görüşmede {{Firma Adı}}'nın dijital vitrinini ve sosyal medya tarafını nasıl güçlendirebileceğimizi konuşmak isterim.

Saygılarımla,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "mobilya",
    name: "5. Mobilya, İç Mimarlık & Yapı Dekorasyon",
    shortName: "Mobilya & Dekorasyon",
    sectorTag: "Mobilya / Dekorasyon",
    regionHint: "İzmit, Başiskele, Gebze, Yalova mobilya, mutfak, cam balkon & iç mimarlık",
    servicesSummary:
      "Sosyal medya & WhatsApp reklamı · Yerinde showroom/ürün çekimi · Dijital katalog · Web sitesi",
    utmCampaign: "ky_mobilya",
    subject: "{{Firma Adı}} showroom çekimleri, sosyal medya ve teklif reklamları",
    body: `{{Hitap}},

{{Firma Adı}}'nın ürün ve tasarımlarını inceledim. Mobilya, mutfak ve dekorasyon sektöründe müşteriyi mağazaya getiren ya da WhatsApp'tan teklif isteten en büyük unsur; ürünlerin kaliteli fotoğraf/Reels çekimleriyle düzenli bir sosyal medya vitrininde sunulması ve doğru lokal reklamlarla hedef kitleye ulaşması oluyor.

{{Özel Not}}

Ben Berat Sırma. {{Şehir}} bölgesinde showroom veya uygulama alanınızda yerinde çekim yaparak; sosyal medya yönetimi, doğrudan WhatsApp/telefon talebi getiren Instagram & Google reklamları, şık dijital ürün katalogları ve kurumsal web sitesi süreçlerini tek elden yürütüyorum.

Güncel tasarım, video ve reklam çalışmalarımı buradan inceleyebilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_mobilya

Uygun olduğunuz bir gün 10 dakikalık kısa bir ön görüşmede {{Firma Adı}} için satış ve teklif trafiğini artıracak adımları paylaşmak isterim. Bu maile kısa bir yanıt dönmeniz yeterli.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "saglik",
    name: "6. Sağlık, Diş Polikliniği & Güzellik Merkezi",
    shortName: "Sağlık & Klinik",
    sectorTag: "Sağlık / Güzellik",
    regionHint: "İzmit, Gebze, Başiskele, Yalova Merkez klinik & güzellik merkezleri",
    servicesSummary:
      "Sosyal medya & klinik Reels · WhatsApp randevu reklamları · Google Haritalar/Ads · WhatsApp AI",
    utmCampaign: "ky_saglik",
    subject: "{{Firma Adı}} için randevu odaklı sosyal medya, Reels ve Google görünürlüğü",
    body: `{{Hitap}},

{{Firma Adı}}'nın dijital görünürlüğünü inceledim. Sağlık, diş kliniği ve güzellik merkezlerinde danışanlar randevu almadan önce Google sonuçlarına ve Instagram'daki klinik videolarına bakarak güven duyduğu merkeze yöneliyor.

{{Özel Not}}

Ben Berat Sırma. {{Şehir}} bölgesinde yerinde çekimle; güven veren klinik ve hizmet Reels videoları, düzenli sosyal medya yönetimi, doğrudan randevu getiren Instagram & Google reklamları ve gelen mesajlara anında yanıt veren WhatsApp otomasyon sistemlerini tek elden kuruyorum.

Hizmet kapsamımı ve güncel referanslarımı buradan inceleyebilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_saglik

Uygun bir zamanınızda 10 dakikalık kısa bir görüşmede {{Firma Adı}} için aylık randevu akışını nasıl düzenli hale getirebileceğimizi konuşmak isterim.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "gida",
    name: "7. Gıda, Restoran, Kafe & Turizm",
    shortName: "Gıda & Restoran",
    sectorTag: "Gıda / Dijital Menü",
    regionHint: "İzmit, Başiskele, Kartepe, Maşukiye, Yalova Termal & Çınarcık",
    servicesSummary:
      "Dijital menü (QR) · Elektronik sipariş sistemi · Mekan/ürün çekimi · Sosyal medya & lokal reklam",
    utmCampaign: "ky_gida",
    subject: "{{Firma Adı}} için dijital menü, elektronik sipariş ve sosyal medya çekimleri",
    body: `{{Hitap}},

{{Firma Adı}}'nı inceledim. Gıda, kafe ve restoran işletmelerinde hem müşteri deneyimini hızlandırmak hem de masa/paket cirosunu artırmak için; hızlı açılan bir dijital (QR) menü, komisyonsuz elektronik sipariş altyapısı ve iştah açan sosyal medya/Reels çekimleri büyük fark yaratıyor.

{{Özel Not}}

Ben Berat Sırma. {{Şehir}} bölgesinde mekanınızda yerinde fotoğraf ve Reels çekimi yaparak; dijital menü ve elektronik sipariş sistemi kurulumu, düzenli sosyal medya yönetimi, bölge bazlı Instagram & Google reklamları ile ambalaj/menü tasarımlarını tek elden sunuyorum.

Coffee Mania, Chicksos ve Atıcı Lokum gibi gıda/mekan markalarıyla yaptığım işleri ve diğer çalışmalarımı buradan görebilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_gida

Uygun olduğunuz bir gün 10 dakikalık kısa bir görüşmede {{Firma Adı}} için dijital menü, elektronik sipariş ve sosyal medya tarafında neler yapabileceğimizi konuşmak isterim.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "eticaret",
    name: "8. E-Ticaret, Kurumsal Web Sitesi, Ambalaj & Toptan",
    shortName: "E-Ticaret & Web",
    sectorTag: "E-Ticaret / Web",
    regionHint: "Kocaeli & Yalova ürün üreticileri, toptancılar ve online satış yapan KOBİ'ler",
    servicesSummary:
      "E-ticaret & kurumsal web sitesi · Ürün fotoğraf/video · Ambalaj tasarımı · Satış reklamları",
    utmCampaign: "ky_eticaret",
    subject: "{{Firma Adı}} için e-ticaret, kurumsal web sitesi ve satış odaklı çekimler",
    body: `{{Hitap}},

{{Firma Adı}}'nın ürün grubunu ve dijital kanallarını inceledim. Ürün satan işletmelerde satışın önündeki en büyük engel genellikle; yavaş veya güven vermeyen web sitesi, ürünün kalitesini tam yansıtmayan görseller ve birbirinden kopuk yürütülen reklam süreçleri oluyor.

{{Özel Not}}

Ben Berat Sırma. {{Şehir}} bölgesindeki işletmeler için e-ticaret sitesi ve kurumsal web sitesi kurulumu, profesyonel ürün fotoğraf/video çekimi, ambalaj & etiket tasarımı, Instagram/Google satış reklamları ve WhatsApp sipariş otomasyonunu tek elden yürütüyorum.

Konkap, ÇZ Yerli Üretim, Bacco ve Monofi gibi markalarla gerçekleştirdiğim web, ambalaj ve reklam işlerini buradan inceleyebilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_eticaret

Uygun olduğunuz bir gün 10 dakikalık kısa bir görüşmede {{Firma Adı}}'nın online satış ve web tarafında neler geliştirebileceğimizi paylaşmak isterim. Bu maile yanıt dönmeniz yeterli.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "sigorta",
    name: "9. Sigorta, Emlak & B2B Hizmetler (OSGB vb.)",
    shortName: "Sigorta & Hizmet",
    sectorTag: "Sigorta / Google Ads",
    regionHint: "İzmit, Gebze, Yalova sigorta acenteleri, emlak ofisleri & OSGB firmaları",
    servicesSummary:
      "Google Ads (arama reklamları) · Sosyal medya & Meta teklif reklamları · Kurumsal kimlik & web",
    utmCampaign: "ky_sigorta",
    subject: "{{Firma Adı}} için Google Ads ve teklif odaklı dijital reklam yönetimi",
    body: `{{Hitap}},

{{Firma Adı}}'nın dijital görünürlüğünü inceledim. Sigorta, emlak ve kurumsal hizmet sektörlerinde en sıcak müşteriler, tam o an Google'da arama yapan ("kasko teklifi", "iş güvenliği", "bölge + hizmet") kişilerden çıkıyor. Doğru kurulmuş bir Google Ads kampanyası ve güven veren bir web/sosyal medya vitrini birleştiğinde boşa giden tıklamalar azalıyor, doğrudan teklif talepleri artıyor.

{{Özel Not}}

Ben Berat Sırma. İstatistik temelli yaklaşımımla {{Şehir}} bölgesindeki firmalar için Google Ads yönetimi, sosyal medya ve teklif toplama reklamları, kurumsal kimlik ve dönüşüm odaklı web sitesi süreçlerini şeffaf aylık raporlamayla tek elden yönetiyorum.

Erdeğer Sigorta ve Eylül Sigorta başta olmak üzere hizmet sektöründeki çalışmalarımı buradan inceleyebilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_sigorta

Dilerseniz {{Firma Adı}} için 10 dakikalık kısa bir görüşmede Google Ads ve dijital müşteri kazanımı tarafındaki fırsatları paylaşabilirim. Bu maile kısa bir yanıt dönmeniz yeterli.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Google Ads, Tasarım & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "genel_kobi",
    name: "10. Genel KOBİ — Tek Elden Dijital Yönetim",
    shortName: "Genel KOBİ",
    sectorTag: "Genel KOBİ",
    regionHint: "Kocaeli & Yalova tüm KOBİ ve kurumsal işletmeler",
    servicesSummary:
      "Sosyal medya · Google Ads & SEO · Fotoğraf/video çekimi · Grafik/katalog · Web & E-ticaret",
    utmCampaign: "ky_genel_kobi",
    subject: "{{Firma Adı}} için tek elden dijital pazarlama, çekim ve web yönetimi",
    body: `{{Hitap}},

{{Firma Adı}}'nın çalışmalarını inceledim. {{Şehir}} bölgesindeki birçok işletmenin yaşadığı en büyük zaman kaybı; sosyal medya reklamları için ayrı, Google reklamları için ayrı, fotoğraf/video çekimi veya tasarım/web işleri için ayrı kişilerle uğraşmak oluyor.

{{Özel Not}}

Ben Berat Sırma. İstatistik temelli yaklaşımımla firmaların sosyal medya yönetimi ve reklamları, Google Ads & SEO, yerinde ürün fotoğraf-video ve tanıtım filmi çekimi, grafik tasarım/katalog ve kurumsal web sitesi/e-ticaret süreçlerini tek muhatap olarak yönetiyorum.

Şimdiye kadar otomotiv, sanayi, inşaat, gıda ve sigorta sektörlerinden 50'den fazla marka için 1000'in üzerinde çalışma yürüttüm. Seçili işlerimi buradan inceleyebilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_genel_kobi

Uygun olduğunuz bir gün 10 dakikalık kısa bir ön görüşmede {{Firma Adı}} için neler yapabileceğimizi konuşmak isterim. Bu maile kısa bir yanıt dönmeniz veya WhatsApp'tan yazmanız yeterli.

İyi çalışmalar dilerim,

Berat Sırma
Dijital Pazarlama, Sosyal Medya, Prodüksiyon & Web
Tel / WhatsApp: 0539 731 5397
www.beratsirma.com.tr`,
  },
  {
    id: "followup",
    name: "11. Kısa Takip Maili (İlk Mailden 3–4 Gün Sonra)",
    shortName: "Takip Maili",
    sectorTag: "Follow-Up",
    regionHint: "İlk maile 3–4 iş günü yanıt dönmeyen firmalar için",
    servicesSummary: "Kısa, kibar ve baskısız 2. dokunuş — B2B dönüşlerin %50+'sı buradan gelir",
    utmCampaign: "ky_followup",
    isFollowUp: true,
    subject: "Re: {{İlk Konu}}",
    body: `{{Hitap}},

Geçen günlerde {{Firma Adı}}'nın dijital reklam, sosyal medya, çekim ve web süreçlerini {{Şehir}} bölgesinde tek elden yönetme konusunda kısa bir mail iletmiştim; yoğunlukta gözden kaçmış olabilir diye nazikçe hatırlatmak istedim.

Güncel portfolyo ve referanslarıma buradan 1 dakikada göz atabilirsiniz:
https://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_followup

Bu dönem böyle bir ihtiyacınız yoksa tek satırla bildirmeniz yeterli, bir daha rahatsız etmem. Görüşmek isterseniz telefon veya WhatsApp üzerinden de her zaman ulaşabilirsiniz.

İyi çalışmalar dilerim,

Berat Sırma
0539 731 5397`,
  },
];

export interface TemplateRenderParams {
  company: string;
  contactName?: string;
  city?: OutreachCity;
  customNote?: string;
  originalSubject?: string;
}

export function renderTemplateString(
  raw: string,
  params: TemplateRenderParams
): string {
  const company = params.company.trim() || "Firmanız";
  const contact = (params.contactName || "").trim();
  const hitap = contact ? `Merhaba ${contact}` : "Merhaba";
  const cityText = params.city || "Kocaeli ve Yalova";
  const customNote = (params.customNote || "").trim();
  const originalSubject =
    (params.originalSubject || "").trim() || `${company} — dijital süreçler hakkında`;

  let out = raw
    .replace(/\{\{Hitap\}\}/g, hitap)
    .replace(/\{\{Yetkili Adı\}\}/g, contact || "İlgili Yetkili")
    .replace(/\{\{Firma Adı\}\}/g, company)
    .replace(/\{\{Şehir\}\}/g, cityText)
    .replace(/\{\{İlk Konu\}\}/g, originalSubject)
    .replace(/\{\{Özel Not\}\}/g, customNote);

  // Collapse extra blank lines if {{Özel Not}} was empty
  out = out.replace(/\n{3,}/g, "\n\n").trim();
  return out;
}

export function getIstanbulDateKey(dateInput: Date | string = new Date()): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const year = parts.find((p) => p.type === "year")?.value || "2026";
  const month = parts.find((p) => p.type === "month")?.value || "01";
  const day = parts.find((p) => p.type === "day")?.value || "01";
  return `${year}-${month}-${day}`;
}
