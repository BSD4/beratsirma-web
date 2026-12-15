import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  countSentToday,
  getOutreachData,
  saveOutreachData,
} from "@/lib/outreach-storage";
import { getOutreachMailerInfo } from "@/lib/outreach-mailer";
import { DEFAULT_OUTREACH_TEMPLATES } from "@/data/outreach-templates";
import type { OutreachSettings, OutreachStatus, OutreachTemplate } from "@/types/outreach";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const data = await getOutreachData();
    const sentToday = countSentToday(data.records);
    const mailer = getOutreachMailerInfo(data.settings.senderName);
    return NextResponse.json({
      data,
      sentToday,
      hasResendKey: mailer.configured,
      mailerProvider: mailer.provider,
      mailerLabel: mailer.providerLabel,
      fromEmail: mailer.fromEmail,
      fromAddress: mailer.fromHeader,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "B2B mail verileri yüklenirken hata oluştu.",
      },
      { status: 500 }
    );
  }
}

interface OutreachPutPayload {
  settings?: Partial<OutreachSettings>;
  templates?: OutreachTemplate[];
  resetTemplateId?: string;
  resetAllTemplates?: boolean;
  updateRecord?: {
    id: string;
    status?: OutreachStatus;
    notes?: string;
  };
  deleteRecordId?: string;
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as OutreachPutPayload;
    const current = await getOutreachData();
    const next = {
      settings: { ...current.settings },
      templates: [...current.templates],
      records: [...current.records],
    };

    if (body.settings) {
      next.settings = {
        ...next.settings,
        ...body.settings,
      };
    }

    if (Array.isArray(body.templates) && body.templates.length > 0) {
      next.templates = body.templates;
    }

    if (body.resetAllTemplates) {
      next.templates = DEFAULT_OUTREACH_TEMPLATES.map((t) => ({ ...t }));
    }

    if (body.resetTemplateId) {
      const def = DEFAULT_OUTREACH_TEMPLATES.find(
        (t) => t.id === body.resetTemplateId
      );
      if (def) {
        next.templates = next.templates.map((t) =>
          t.id === body.resetTemplateId ? { ...def } : t
        );
      }
    }

    if (body.updateRecord && body.updateRecord.id) {
      next.records = next.records.map((r) => {
        if (r.id !== body.updateRecord!.id) return r;
        return {
          ...r,
          status: body.updateRecord!.status ?? r.status,
          notes:
            typeof body.updateRecord!.notes === "string"
              ? body.updateRecord!.notes
              : r.notes,
        };
      });
    }

    if (body.deleteRecordId) {
      next.records = next.records.filter((r) => r.id !== body.deleteRecordId);
    }

    await saveOutreachData(next);
    const saved = await getOutreachData();
    const mailer = getOutreachMailerInfo(saved.settings.senderName);

    return NextResponse.json({
      ok: true,
      data: saved,
      sentToday: countSentToday(saved.records),
      mailerProvider: mailer.provider,
      mailerLabel: mailer.providerLabel,
      fromEmail: mailer.fromEmail,
      fromAddress: mailer.fromHeader,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "B2B mail ayarları kaydedilirken hata oluştu.",
      },
      { status: 500 }
    );
  }
}
