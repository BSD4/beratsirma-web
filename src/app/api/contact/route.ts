import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
  website?: string; // honeypot
  utm?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_content?: string;
    referrer?: string;
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent drop if honeypot bot field is filled
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Mesajınız alındı.",
      });
    }

    const name = (body.name || "").trim();
    const company = (body.company || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const topic = (body.topic || "Genel Görüşme").trim();
    const message = (body.message || "").trim();
    const utm = body.utm || {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Lütfen adınız, e-posta adresiniz ve mesajınızı eksiksiz doldurun." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir e-posta adresi girin." },
        { status: 400 }
      );
    }

    const utmLines = [
      utm.utm_source ? `Source: ${utm.utm_source}` : null,
      utm.utm_medium ? `Medium: ${utm.utm_medium}` : null,
      utm.utm_campaign ? `Campaign: ${utm.utm_campaign}` : null,
      utm.utm_content ? `Content: ${utm.utm_content}` : null,
      utm.referrer ? `Referrer: ${utm.referrer}` : null,
    ].filter(Boolean);

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "sirma_berat@hotmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Berat Sırma Platform <onboarding@resend.dev>";

    if (!apiKey) {
      // Development fallback so local previews can test form flow smoothly
      console.log("[CONTACT_FORM_PREVIEW]", {
        name,
        company,
        email,
        phone,
        topic,
        message,
        utm: utmLines,
      });
      return NextResponse.json({
        ok: true,
        previewMode: true,
        message:
          "Mesajınız test modunda kaydedildi. Canlı yayında Vercel'e RESEND_API_KEY eklendiğinde doğrudan e-postanıza iletilecektir.",
      });
    }

    const resend = new Resend(apiKey);
    const subject = `[Web Talebi · ${topic}] ${company ? `${company} — ` : ""}${name}`;

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;background:#0C0E11;color:#F4F3EF;padding:28px;border-radius:12px;max-width:620px;">
        <div style="font-size:11px;letter-spacing:0.14em;color:#C49A52;text-transform:uppercase;margin-bottom:8px;">
          BERAT SIRMA · YENİ B2B GÖRÜŞME TALEBİ
        </div>
        <h2 style="margin:0 0 18px 0;font-size:22px;color:#F4F3EF;">
          ${escapeHtml(topic)}
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
          <tr><td style="padding:8px 0;color:#A7AEBA;width:120px;">Ad Soyad:</td><td style="padding:8px 0;color:#F4F3EF;font-weight:600;">${escapeHtml(name)}</td></tr>
          ${company ? `<tr><td style="padding:8px 0;color:#A7AEBA;">Firma:</td><td style="padding:8px 0;color:#F4F3EF;font-weight:600;">${escapeHtml(company)}</td></tr>` : ""}
          <tr><td style="padding:8px 0;color:#A7AEBA;">E-posta:</td><td style="padding:8px 0;color:#D9B675;"><a href="mailto:${escapeHtml(email)}" style="color:#D9B675;">${escapeHtml(email)}</a></td></tr>
          ${phone ? `<tr><td style="padding:8px 0;color:#A7AEBA;">Telefon:</td><td style="padding:8px 0;color:#F4F3EF;">${escapeHtml(phone)}</td></tr>` : ""}
        </table>
        <div style="background:#14181F;border:1px solid #242933;border-radius:8px;padding:16px;font-size:14px;line-height:1.65;color:#E5E7EB;white-space:pre-wrap;">${escapeHtml(message)}</div>
        ${
          utmLines.length > 0
            ? `<div style="margin-top:18px;padding-top:14px;border-top:1px solid #242933;font-size:12px;color:#A7AEBA;">
                <strong style="color:#D9B675;">Kampanya / UTM Kaynağı:</strong><br/>
                ${utmLines.map((line) => escapeHtml(line as string)).join(" · ")}
              </div>`
            : ""
        }
      </div>
    `;

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "E-posta gönderiminde geçici bir sorun oluştu. Lütfen doğrudan e-posta veya WhatsApp ile ulaşın." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Mesajınız başarıyla iletildi. En geç 24 saat içinde bizzat dönüş yapacağım.",
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "İstek işlenirken bir hata oluştu." },
      { status: 500 }
    );
  }
}
