import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif"]);
const MAX_SIZE_BYTES = 6 * 1024 * 1024; // 6MB

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 400 });
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Dosya boyutu 6 MB sınırını aşıyor." },
        { status: 400 }
      );
    }

    const origExt = path.extname(file.name).toLowerCase() || ".jpg";
    if (!ALLOWED_EXT.has(origExt)) {
      return NextResponse.json(
        { error: "Sadece JPG, PNG, WEBP, SVG veya GIF görselleri yüklenebilir." },
        { status: 400 }
      );
    }

    const safeBase = path
      .basename(file.name, origExt)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "gorsel";

    const fileName = `${Date.now()}-${safeBase}${origExt}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    // Try saving locally to public/uploads (works in local dev & self-hosted)
    try {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadsDir, { recursive: true });
      await fs.writeFile(path.join(uploadsDir, fileName), bytes);
      return NextResponse.json({ ok: true, url: `/uploads/${fileName}` });
    } catch {
      // On read-only serverless (Vercel without Blob), return data URL for smaller images (<750KB)
      if (bytes.length <= 750 * 1024) {
        const mime = file.type || "image/jpeg";
        const dataUrl = `data:${mime};base64,${bytes.toString("base64")}`;
        return NextResponse.json({ ok: true, url: dataUrl });
      }
      return NextResponse.json(
        {
          error:
            "Canlı sunucuda 750KB üstü görseller için görsel URL'si yapıştırın veya dosyayı küçültün.",
        },
        { status: 413 }
      );
    }
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Görsel yüklenirken hata oluştu." },
      { status: 500 }
    );
  }
}
