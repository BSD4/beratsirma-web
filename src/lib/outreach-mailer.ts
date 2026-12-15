import nodemailer from "nodemailer";
import { Resend } from "resend";

export type MailerProvider = "smtp" | "resend" | "preview";

export interface MailerInfo {
  provider: MailerProvider;
  providerLabel: string;
  configured: boolean;
  fromEmail: string;
  fromHeader: string;
  smtpHost?: string;
}

function extractEmail(raw: string): string {
  const match = raw.match(/<([^>]+)>/);
  return (match ? match[1] : raw).trim();
}

export function getOutreachMailerInfo(senderName: string): MailerInfo {
  const cleanName = (senderName || "Berat Sırma").trim();
  const smtpHost = (process.env.SMTP_HOST || "").trim();
  const smtpUser = (process.env.SMTP_USER || "").trim();
  const smtpPass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");

  if (smtpHost && smtpUser && smtpPass) {
    const fromEmail = extractEmail(
      process.env.SMTP_FROM_EMAIL || smtpUser
    );
    return {
      provider: "smtp",
      providerLabel: `SMTP (${smtpHost})`,
      configured: true,
      fromEmail,
      fromHeader: `${cleanName} <${fromEmail}>`,
      smtpHost,
    };
  }

  const resendFrom = extractEmail(
    process.env.OUTREACH_FROM_EMAIL ||
      process.env.CONTACT_FROM_EMAIL ||
      "iletisim@beratsirma.com.tr"
  );

  if (process.env.RESEND_API_KEY) {
    return {
      provider: "resend",
      providerLabel: "Resend API",
      configured: true,
      fromEmail: resendFrom,
      fromHeader: `${cleanName} <${resendFrom}>`,
    };
  }

  return {
    provider: "preview",
    providerLabel: "Yerel Önizleme",
    configured: false,
    fromEmail: resendFrom,
    fromHeader: `${cleanName} <${resendFrom}>`,
  };
}

export interface SendOutreachEmailArgs {
  senderName: string;
  replyTo?: string;
  to: string;
  subject: string;
  text: string;
}

export interface SendOutreachEmailResult {
  provider: MailerProvider;
  messageId?: string;
  previewMode: boolean;
  fromHeader: string;
}

export async function sendOutreachEmail(
  args: SendOutreachEmailArgs
): Promise<SendOutreachEmailResult> {
  const info = getOutreachMailerInfo(args.senderName);
  const cleanReplyTo = (args.replyTo || "").trim();
  const useReplyTo =
    cleanReplyTo &&
    cleanReplyTo.toLowerCase() !== info.fromEmail.toLowerCase()
      ? cleanReplyTo
      : undefined;

  if (info.provider === "smtp") {
    const host = (process.env.SMTP_HOST || "").trim();
    const portRaw = Number(process.env.SMTP_PORT || "465");
    const port = Number.isFinite(portRaw) && portRaw > 0 ? portRaw : 465;
    const user = (process.env.SMTP_USER || "").trim();
    const pass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");

    const transporter = nodemailer.createTransport({
      name: "beratsirma.com.tr",
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });

    const sent = await transporter.sendMail({
      from: info.fromHeader,
      to: args.to,
      ...(useReplyTo ? { replyTo: useReplyTo } : {}),
      subject: args.subject,
      text: args.text,
    });

    return {
      provider: "smtp",
      messageId: sent.messageId,
      previewMode: false,
      fromHeader: info.fromHeader,
    };
  }

  if (info.provider === "resend" && process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data: sendRes, error } = await resend.emails.send({
      from: info.fromHeader,
      to: [args.to],
      ...(useReplyTo ? { replyTo: useReplyTo } : {}),
      subject: args.subject,
      text: args.text,
    });

    if (error) {
      throw new Error(
        `Resend gönderim hatası: ${error.message || "E-posta gönderilemedi."}`
      );
    }

    return {
      provider: "resend",
      messageId: sendRes?.id,
      previewMode: false,
      fromHeader: info.fromHeader,
    };
  }

  console.log("[B2B_OUTREACH_PREVIEW]", {
    from: info.fromHeader,
    to: args.to,
    replyTo: useReplyTo || info.fromEmail,
    subject: args.subject,
    mode: "plain-text-only",
  });

  return {
    provider: "preview",
    previewMode: true,
    fromHeader: info.fromHeader,
  };
}
