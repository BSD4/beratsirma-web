import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  countSentToday,
  getOutreachData,
  saveOutreachData,
} from "@/lib/outreach-storage";
import {
  getOutreachMailerInfo,
  sendOutreachEmail,
} from "@/lib/outreach-mailer";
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

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as SendOutreachPayload;
    const data = await getOutreachData();
    const sentToday = countSentToday(data.records);
    const mailerInfo = getOutreachMailerInfo(data.settings.senderName);

    const isTest = Boolean(payload.isTest);
    const isFollowUp = Boolean(payload.followUpRecordId);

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

    const replyTo = (data.settings.replyTo || mailerInfo.fromEmail).trim();

    let sendResult;
    try {
      sendResult = await sendOutreachEmail({
        senderName: data.settings.senderName,
        replyTo,
        to: targetEmail,
        subject,
        text: bodyText,
      });
    } catch (sendErr) {
      console.error("Outreach mailer error:", sendErr);
      return NextResponse.json(
        {
          error:
            sendErr instanceof Error
              ? `Gönderim hatası (${mailerInfo.providerLabel}): ${sendErr.message}`
              : "E-posta gönderilemedi.",
        },
        { status: 502 }
      );
    }

    // Test email does not modify CRM records
    if (isTest) {
      return NextResponse.json({
        ok: true,
        isTest: true,
        provider: sendResult.provider,
        previewMode: sendResult.previewMode,
        sentToday,
        message: sendResult.previewMode
          ? `Test maili yerel önizleme modunda işlendi (canlı sunucuda ${targetEmail} adresine gider).`
          : `Test maili ${mailerInfo.providerLabel} üzerinden ${targetEmail} adresine gönderildi!`,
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
        resendId: sendResult.messageId,
      };
      data.records = [newRecord, ...data.records];
      savedRecord = newRecord;
    }

    await saveOutreachData(data);
    const updatedSentToday = countSentToday(data.records);

    return NextResponse.json({
      ok: true,
      provider: sendResult.provider,
      previewMode: sendResult.previewMode,
      record: savedRecord,
      data,
      sentToday: updatedSentToday,
      message: isFollowUp
        ? `Takip maili (${mailerInfo.providerLabel}) ${targetEmail} adresine gönderildi.`
        : `${company} (${targetEmail}) adresine ${mailerInfo.providerLabel} ile gönderildi.`,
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
