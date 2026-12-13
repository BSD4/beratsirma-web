import fs from "fs/promises";
import path from "path";
import type { OutreachData, OutreachRecord, OutreachTemplate } from "@/types/outreach";
import {
  DEFAULT_OUTREACH_SETTINGS,
  DEFAULT_OUTREACH_TEMPLATES,
  getIstanbulDateKey,
} from "@/data/outreach-templates";

const LOCAL_FILE_PATH = path.join(process.cwd(), "src", "data", "outreach-data.json");
const KV_KEY = "beratsirma:outreach:v1";
const MAX_RECORDS = 2000;

function hasKvConfig(): boolean {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

function mergeTemplates(stored?: OutreachTemplate[]): OutreachTemplate[] {
  if (!Array.isArray(stored) || stored.length === 0) {
    return DEFAULT_OUTREACH_TEMPLATES;
  }
  const storedById = new Map<string, OutreachTemplate>();
  for (const tpl of stored) {
    if (tpl && typeof tpl.id === "string") {
      storedById.set(tpl.id, tpl);
    }
  }
  const merged = DEFAULT_OUTREACH_TEMPLATES.map((def) => {
    const custom = storedById.get(def.id);
    if (!custom) return def;
    return {
      ...def,
      name: custom.name || def.name,
      shortName: custom.shortName || def.shortName,
      sectorTag: custom.sectorTag || def.sectorTag,
      regionHint: custom.regionHint || def.regionHint,
      servicesSummary: custom.servicesSummary || def.servicesSummary,
      utmCampaign: custom.utmCampaign || def.utmCampaign,
      subject: custom.subject || def.subject,
      body: custom.body || def.body,
      isFollowUp: def.isFollowUp,
    };
  });

  // Preserve any extra user-created templates if ever added
  for (const tpl of stored) {
    if (!DEFAULT_OUTREACH_TEMPLATES.some((d) => d.id === tpl.id)) {
      merged.push(tpl);
    }
  }
  return merged;
}

function mergeWithDefaults(partial: Partial<OutreachData> | null | undefined): OutreachData {
  if (!partial || typeof partial !== "object") {
    return {
      settings: { ...DEFAULT_OUTREACH_SETTINGS },
      templates: DEFAULT_OUTREACH_TEMPLATES,
      records: [],
    };
  }
  const dailyLimitRaw = Number(partial.settings?.dailyLimit);
  const followUpDaysRaw = Number(partial.settings?.followUpDays);

  return {
    settings: {
      senderName:
        (partial.settings?.senderName || DEFAULT_OUTREACH_SETTINGS.senderName).trim() ||
        DEFAULT_OUTREACH_SETTINGS.senderName,
      replyTo:
        (partial.settings?.replyTo || DEFAULT_OUTREACH_SETTINGS.replyTo).trim() ||
        DEFAULT_OUTREACH_SETTINGS.replyTo,
      dailyLimit:
        Number.isFinite(dailyLimitRaw) && dailyLimitRaw >= 1
          ? Math.min(95, Math.round(dailyLimitRaw))
          : DEFAULT_OUTREACH_SETTINGS.dailyLimit,
      followUpDays:
        Number.isFinite(followUpDaysRaw) && followUpDaysRaw >= 1
          ? Math.min(30, Math.round(followUpDaysRaw))
          : DEFAULT_OUTREACH_SETTINGS.followUpDays,
    },
    templates: mergeTemplates(partial.templates),
    records: Array.isArray(partial.records)
      ? partial.records.slice(0, MAX_RECORDS)
      : [],
  };
}

export async function getOutreachData(): Promise<OutreachData> {
  if (hasKvConfig()) {
    try {
      const res = await fetch(
        `${process.env.KV_REST_API_URL}/get/${encodeURIComponent(KV_KEY)}`,
        {
          headers: {
            Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as { result?: unknown };
        if (data.result) {
          let parsed: unknown = data.result;
          for (let i = 0; i < 3 && typeof parsed === "string"; i += 1) {
            parsed = JSON.parse(parsed);
          }
          if (parsed && typeof parsed === "object") {
            return mergeWithDefaults(parsed as Partial<OutreachData>);
          }
        }
      }
    } catch (err) {
      console.error("Outreach KV read error:", err);
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<OutreachData>;
    return mergeWithDefaults(parsed);
  } catch {
    return mergeWithDefaults(null);
  }
}

export async function saveOutreachData(
  data: OutreachData
): Promise<{ mode: "kv" | "local-file" }> {
  const merged = mergeWithDefaults(data);

  if (hasKvConfig()) {
    const res = await fetch(`${process.env.KV_REST_API_URL}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["SET", KV_KEY, JSON.stringify(merged)]),
      cache: "no-store",
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Outreach KV kayıt hatası: ${txt}`);
    }
    return { mode: "kv" };
  }

  try {
    await fs.writeFile(LOCAL_FILE_PATH, JSON.stringify(merged, null, 2), "utf8");
    return { mode: "local-file" };
  } catch {
    throw new Error(
      "Canlı sunucuda kalıcı kayıt için Upstash Redis (KV_REST_API_URL & KV_REST_API_TOKEN) gereklidir."
    );
  }
}

export function countSentToday(records: OutreachRecord[]): number {
  const today = getIstanbulDateKey();
  let count = 0;
  for (const r of records) {
    if (r.sentAt && getIstanbulDateKey(r.sentAt) === today) {
      count += 1;
    }
    if (r.followUpSentAt && getIstanbulDateKey(r.followUpSentAt) === today) {
      count += 1;
    }
  }
  return count;
}
