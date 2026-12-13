import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  countSentToday,
  getOutreachData,
  saveOutreachData,
} from "@/lib/outreach-storage";
import type { OutreachCity, OutreachRecord } from "@/types/outreach";

interface SendOutreachPayload {
  company?: string;
  contactName?: string;
  email?: string;
  city?: OutreachCity;
  sectorId?: string;
  sectorName?: string;
  templateId?: string;
  subject?: string;
  bodyText?: string;
  customNote?: string;
  isTest?: boolean;
  allowDuplicate?: boolean;
  followUpRecordId?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveFromEmailAddress(): string {
  const raw =
    process.env.OUTREACH_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    "iletisim@beratsirma.com.tr";
  const match = raw.match(/<([^>]+)>/);
  return (match ? match[1] : raw).trim();
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as SendOutreachPayload;
    const data = await getOutreachData();
    const sentToday = countSentToday(data.records);

    const isTest = Boolean(payload.isTest);
    const isFollowUp = Boolean(payload.followUpRecordId);
    const fromEmailAddr = resolveFromEmailAddress();

    const targetEmail = (
      isTest ? payload.email || "sirma_berat@hotmail.com" : payload.email || ""
    )
      .trim()
      .toLowerCase();
    const company = (payload.company || "").trim();
    const contactName = (payload.contactName || "").trim();
    const subject = (payload.subject || "").trim();
    const bodyText = (payload.bodyText || "").trim();
    const city: OutreachCity =
      payload.city === "Kocaeli" ||
      payload.city === "Yalova" ||
      payload.city === "Kocaeli & Yalova"
        ? payload.city
        : "Kocaeli";

    if (!EMAIL_REGEX.test(targetEmail)) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir alıcı e-posta adresi girin." },
        { status: 400 }
      );
    }

    if (!subject || !bodyText) {
      return NextResponse.json(
        { error: "Konu ve e-posta metni boş olamaz." },
        { status: 400 }
      );
    }

    if (!isTest && !isFollowUp && !company) {
      return NextResponse.json(
        { error: "Lütfen firma adını girin." },
        { status: 400 }
      );
    }

    // Daily warm-up protection (never blocks test emails)
    if (!isTest && sentToday >= data.settings.dailyLimit) {
      return NextResponse.json(
        {
          error: `Bugünkü güvenli ısınma limitine ulaşıldı (${sentToday}/${data.settings.dailyLimit}). Domain itibarı için yarın devam edebilir veya 2-3. haftadaysanız Ayarlar sekmesinden günlük limiti artırabilirsiniz.`,
        },
        { status: 429 }
      );
    }

    // Duplicate email protection for initial outreach
    if (!isTest && !isFollowUp && !payload.allowDuplicate) {
      const existing = data.records.find(
        (r) => r.email.trim().toLowerCase() === targetEmail
      );
      if (existing) {
        return NextResponse.json(
          {
            error: `${targetEmail} adresine daha önce (${existing.company}) mail gönderilmiş. Takip maili göndermek için Geçmiş sekmesini kullanın veya "Tekrar gönderime izin ver" seçeneğini işaretleyin.`,
            duplicate: true,
          },
          { status: 409 }
        );
      }
    }

    const fromHeader = `${data.settings.senderName} <${fromEmailAddr}>`;
    const replyTo = (data.settings.replyTo || fromEmailAddr).trim();

    const apiKey = process.env.RESEND_API_KEY;
    let resendId: string | undefined;
    let previewMode = false;

    if (!apiKey) {
      previewMode = true;
      console.log("[B2B_OUTREACH_PREVIEW]", {
        from: fromHeader,
        to: targetEmail,
        replyTo,
        subject,
        mode: "plain-text-only",
      });
    } else {
      const resend = new Resend(apiKey);
      // Pure plain-text email (no HTML/CSS/tracking links) for maximum B2B Inbox placement
      const { data: sendRes, error } = await resend.emails.send({
        from: fromHeader,
        to: [targetEmail],
        replyTo,
        subject,
        text: bodyText,
      });

      if (error) {
        console.error("Resend B2B outreach error:", error);
        return NextResponse.json(
          {
            error: `Resend gönderim hatası: ${error.message || "E-posta gönderilemedi."}`,
          },
          { status: 502 }
        );
      }
      resendId = sendRes?.id;
    }

    // Test email does not modify CRM records
    if (isTest) {
      return NextResponse.json({
        ok: true,
        isTest: true,
        previewMode,
        sentToday,
        message: previewMode
          ? `Test maili yerel önizleme modunda işlendi (canlı sunucuda ${targetEmail} adresine gider).`
          : `Saf düz metin test maili ${targetEmail} adresine gönderildi!`,
      });
    }

    const nowIso = new Date().toISOString();
    let savedRecord: OutreachRecord | undefined;

    if (isFollowUp && payload.followUpRecordId) {
      data.records = data.records.map((r) => {
        if (r.id !== payload.followUpRecordId) return r;
        const updated: OutreachRecord = {
          ...r,
          followUpSentAt: nowIso,
          status: r.status === "sent" ? "followup_sent" : r.status,
        };
        savedRecord = updated;
        return updated;
      });
    } else {
      const newRecord: OutreachRecord = {
        id: `out_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        company,
        contactName,
        email: targetEmail,
        city,
        sectorId: payload.sectorId || payload.templateId || "genel_kobi",
        sectorName: payload.sectorName || "Genel KOBİ",
        templateId: payload.templateId || "genel_kobi",
        subject,
        customNote: (payload.customNote || "").trim(),
        sentAt: nowIso,
        status: "sent",
        notes: "",
        resendId,
      };
      data.records = [newRecord, ...data.records];
      savedRecord = newRecord;
    }

    await saveOutreachData(data);
    const updatedSentToday = countSentToday(data.records);

    return NextResponse.json({
      ok: true,
      previewMode,
      record: savedRecord,
      data,
      sentToday: updatedSentToday,
      message: isFollowUp
        ? `Takip maili ${targetEmail} adresine gönderildi.`
        : `${company} (${targetEmail}) adresine başarıyla gönderildi.`,
    });
  } catch (err) {
    console.error("Outreach send API error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Gönderim sırasında beklenmeyen bir hata oluştu.",
      },
      { status: 500 }
    );
  }
}
