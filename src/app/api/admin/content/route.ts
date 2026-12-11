import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getCmsContent,
  getStorageMode,
  resetCmsContent,
  saveCmsContent,
} from "@/lib/cms-storage";
import type { CmsContent } from "@/types/cms";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getCmsContent();
  return NextResponse.json(
    {
      content,
      storageMode: getStorageMode(),
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { content?: CmsContent };
    if (!body.content) {
      return NextResponse.json({ error: "Geçersiz içerik verisi." }, { status: 400 });
    }

    const result = await saveCmsContent(body.content);
    revalidatePath("/", "layout");
    revalidatePath("/projeler");

    return NextResponse.json({
      ok: true,
      mode: result.mode,
      message: "Değişiklikler kaydedildi ve canlı sitede güncellendi.",
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "İçerik kaydedilirken hata oluştu.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    await resetCmsContent();
    revalidatePath("/", "layout");
    revalidatePath("/projeler");
    const content = await getCmsContent();
    return NextResponse.json({
      ok: true,
      content,
      message: "Tüm içerikler varsayılan ayarlara sıfırlandı.",
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Sıfırlama sırasında hata oluştu.",
      },
      { status: 500 }
    );
  }
}
