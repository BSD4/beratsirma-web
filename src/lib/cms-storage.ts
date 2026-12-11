import fs from "fs/promises";
import path from "path";
import type { CmsContent } from "@/types/cms";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";

const LOCAL_FILE_PATH = path.join(process.cwd(), "src", "data", "cms-content.json");
const KV_KEY = "beratsirma:cms:v1";

function hasKvConfig(): boolean {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

export function getStorageMode(): "kv" | "local-file" {
  return hasKvConfig() ? "kv" : "local-file";
}

function mergeWithDefaults(partial: Partial<CmsContent> | null | undefined): CmsContent {
  if (!partial || typeof partial !== "object") {
    return DEFAULT_CMS_CONTENT;
  }
  return {
    site: { ...DEFAULT_CMS_CONTENT.site, ...(partial.site || {}) },
    hero: { ...DEFAULT_CMS_CONTENT.hero, ...(partial.hero || {}) },
    problems: { ...DEFAULT_CMS_CONTENT.problems, ...(partial.problems || {}) },
    servicesSection: {
      ...DEFAULT_CMS_CONTENT.servicesSection,
      ...(partial.servicesSection || {}),
    },
    referencesSection: {
      ...DEFAULT_CMS_CONTENT.referencesSection,
      ...(partial.referencesSection || {}),
    },
    portfolioSection: {
      ...DEFAULT_CMS_CONTENT.portfolioSection,
      ...(partial.portfolioSection || {}),
    },
    about: { ...DEFAULT_CMS_CONTENT.about, ...(partial.about || {}) },
    contact: { ...DEFAULT_CMS_CONTENT.contact, ...(partial.contact || {}) },
    footer: { ...DEFAULT_CMS_CONTENT.footer, ...(partial.footer || {}) },
  };
}

export async function getCmsContent(): Promise<CmsContent> {
  // 1. Try Vercel KV / Upstash Redis if configured (production persistence)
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
            return mergeWithDefaults(parsed as Partial<CmsContent>);
          }
        }
      }
    } catch (err) {
      console.error("KV read error, falling back to local/defaults:", err);
    }
  }

  // 2. Try local JSON file (works seamlessly locally & bundled initial overrides)
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<CmsContent>;
    return mergeWithDefaults(parsed);
  } catch {
    return DEFAULT_CMS_CONTENT;
  }
}

export async function saveCmsContent(content: CmsContent): Promise<{
  mode: "kv" | "local-file";
}> {
  const merged = mergeWithDefaults(content);

  // Save to Upstash Redis / Vercel KV when configured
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
      throw new Error(`KV kayıt hatası: ${txt}`);
    }
    return { mode: "kv" };
  }

  // Otherwise save to local JSON file
  try {
    await fs.writeFile(LOCAL_FILE_PATH, JSON.stringify(merged, null, 2), "utf8");
    return { mode: "local-file" };
  } catch {
    throw new Error(
      "Canlı Vercel sunucusunda kalıcı kaydetme için Vercel panelinden ücretsiz Upstash Redis (KV_REST_API_URL & KV_REST_API_TOKEN) bağlamanız gerekir."
    );
  }
}

export async function resetCmsContent(): Promise<void> {
  if (hasKvConfig()) {
    await fetch(`${process.env.KV_REST_API_URL}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["DEL", KV_KEY]),
      cache: "no-store",
    });
    return;
  }
  try {
    await fs.unlink(LOCAL_FILE_PATH);
  } catch {
    // already default
  }
}
