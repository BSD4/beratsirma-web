# Berat Sırma — Dijital Pazarlama, Reklam, Tasarım ve Web Platformu

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Resend + Tek Kullanıcılı Admin Paneli (`/bs`) altyapısıyla geliştirilmiş kurumsal marka ve portfolyo platformu.

## Yerel Çalıştırma

```bash
npm install
npm run dev
```

- **Site:** `http://localhost:3000`
- **Admin Paneli:** `http://localhost:3000/bs` *(varsayılan yerel şifre: `berat2026`)*

## GitHub + Vercel ile Canlıya Alma

1. Projeyi GitHub reposuna gönderin (`git push -u origin main`).
2. [Vercel](https://vercel.com) panelinde **Add New Project** → GitHub reponuzu seçin → **Deploy** butonuna basın.
3. **Vercel → Project Settings → Environment Variables** altına şu değişkenleri ekleyin:
   - `ADMIN_PASSWORD`: `/bs` yönetim paneli için güçlü şifreniz
   - `ADMIN_SESSION_SECRET`: Uzun, rastgele bir güvenlik anahtarı
   - `RESEND_API_KEY`: [resend.com](https://resend.com) üzerinden ücretsiz API anahtarı
   - `CONTACT_TO_EMAIL`: Mesajların düşeceği e-posta adresiniz (`sirma_berat@hotmail.com` vb.)
   - `CONTACT_FROM_EMAIL`: Doğrulanmış domain mailiniz (test için `Berat Sırma Web <onboarding@resend.dev>`)
   - `NEXT_PUBLIC_SITE_URL`: Canlı domaininiz (`https://beratsirma.com`)
4. **Canlıda `/bs` Panelinden Kalıcı Kayıt İçin (Opsiyonel ama Önerilen):**
   - Vercel projenizde **Storage → Marketplace → Upstash Redis** (ücretsiz katman) oluşturup projeye bağlayın (`KV_REST_API_URL` ve `KV_REST_API_TOKEN` otomatik eklenir).
   - Ardından **Redeploy** yapın; artık canlı sitede `/bs` üzerinden yaptığınız tüm metin/görsel/portfolyo düzenlemeleri anında kalıcı olarak yayınlanır.

## B2B Mail Marketing İçin UTM Takibi

Firmalara gönderdiğiniz e-postalardaki site linkine UTM ekleyebilirsiniz:

```text
https://beratsirma.com/?utm_source=email&utm_medium=outreach&utm_campaign=kobi-q1
```

Firma yetkilisi iletişim formunu doldurduğunda gelen e-postanın en altında **hangi mail kampanyasından geldiği** otomatik olarak görünür.
