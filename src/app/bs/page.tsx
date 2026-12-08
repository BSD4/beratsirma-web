import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getCmsContent, getStorageMode } from "@/lib/cms-storage";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Yönetim Paneli",
  robots: { index: false, follow: false },
};

export default async function BsAdminPage() {
  const authenticated = await isAdminAuthenticated();
  const content = authenticated ? await getCmsContent() : null;
  const storageMode = getStorageMode();

  return (
    <AdminApp
      initialAuthenticated={authenticated}
      initialContent={content}
      storageMode={storageMode}
    />
  );
}
