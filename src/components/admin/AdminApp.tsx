"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  FileText,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Plus,
  RotateCcw,
  Save,
  Search,
  Settings,
  Trash2,
  User,
} from "lucide-react";
import type { CmsContent } from "@/types/cms";
import {
  ARCHIVE_CATEGORIES,
  type ArchiveCategory,
  type ArchiveItem,
} from "@/data/portfolio-archive";
import { ImageField } from "@/components/admin/ImageField";
import { OutreachTab } from "@/components/admin/OutreachTab";

type TabId =
  | "outreach"
  | "general"
  | "hero"
  | "problems"
  | "services"
  | "references"
  | "portfolio"
  | "about";

const TABS: { id: TabId; label: string; icon: typeof Settings; badge?: string }[] = [
  { id: "outreach", label: "B2B Mail Marketing", icon: Mail, badge: "KOBİ" },
  { id: "general", label: "Genel & İletişim", icon: Settings },
  { id: "hero", label: "Hero (İlk Ekran)", icon: LayoutDashboard },
  { id: "problems", label: "Sorun & Çözüm", icon: HelpCircle },
  { id: "services", label: "Hizmetler", icon: Briefcase },
  { id: "references", label: "Referanslar", icon: Award },
  { id: "portfolio", label: "Portfolyo", icon: FolderKanban },
  { id: "about", label: "Hakkımda", icon: User },
];

const INPUT_CLS =
  "w-full rounded-lg bg-[#0A0C0F] border border-white/12 px-3 py-2 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors";

const TEXTAREA_CLS =
  "w-full rounded-lg bg-[#0A0C0F] border border-white/12 px-3 py-2 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors resize-y";

export function AdminApp({
  initialAuthenticated,
  initialContent,
  storageMode,
}: {
  initialAuthenticated: boolean;
  initialContent: CmsContent | null;
  storageMode: "kv" | "local-file";
}) {
  const [authed, setAuthed] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [content, setContent] = useState<CmsContent | null>(initialContent);
  const [activeTab, setActiveTab] = useState<TabId>("general");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Portfolio filter inside admin
  const [portfolioSearch, setPortfolioSearch] = useState("");
  const [portfolioCatFilter, setPortfolioCatFilter] =
    useState<ArchiveCategory>("Tümü");

  const showToast = (type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4500);
  };

  const updateContent = (updater: (prev: CmsContent) => CmsContent) => {
    setContent((prev) => {
      if (!prev) return prev;
      setDirty(true);
      return updater(prev);
    });
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Giriş başarısız.");

      const contentRes = await fetch("/api/admin/content");
      const contentData = await contentRes.json();
      setContent(contentData.content);
      setAuthed(true);
      setPassword("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Giriş hatası.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthed(false);
    setContent(null);
    setDirty(false);
  };

  const handleSave = async () => {
    if (!content) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Kayıt başarısız.");
      setDirty(false);
      showToast("ok", data.message || "Değişiklikler canlı sitede yayınlandı!");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Kayıt hatası.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      !window.confirm(
        "Tüm içerikler ilk varsayılan haline döndürülecek. Emin misiniz?"
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sıfırlama başarısız.");
      setContent(data.content);
      setDirty(false);
      showToast("ok", "Tüm içerikler varsayılan ayarlara sıfırlandı.");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Sıfırlama hatası.");
    } finally {
      setSaving(false);
    }
  };

  // ==================== LOGIN SCREEN ====================
  if (!authed || !content) {
    return (
      <div className="min-h-screen bg-[#0A0C0F] bg-arch-grid text-[#F4F3EF] flex items-center justify-center p-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-3xl bg-[#12151B] border border-white/12 p-7 sm:p-9 space-y-6 shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
        >
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#C49A52]/15 border border-[#C49A52]/40 text-[#DFBE82] flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Berat Sırma<span className="text-[#C49A52]">.</span> Admin
            </h1>
            <p className="text-xs text-[#9CA3AF]">
              Tek kullanıcılı site içerik ve portfolyo yönetim paneli
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="admin-pass" className="block text-xs text-[#B4BAC6]">
              Yönetici Şifresi
            </label>
            <input
              id="admin-pass"
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Şifrenizi girin"
              className={INPUT_CLS}
            />
          </div>

          {loginError && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full py-3 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-sm hover:bg-[#DFBE82] disabled:opacity-60 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            {loggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>Panele Giriş Yap</span>
          </button>

          <div className="text-center">
            <Link
              href="/"
              className="text-xs text-[#8C94A3] hover:text-[#DFBE82] transition-colors"
            >
              ← Siteye geri dön
            </Link>
          </div>
        </form>
      </div>
    );
  }

  // ==================== FILTERED PORTFOLIO LIST ====================
  const filteredPortfolio = content.portfolioSection.items
    .map((item, originalIdx) => ({ item, originalIdx }))
    .filter(({ item }) => {
      const matchCat =
        portfolioCatFilter === "Tümü" || item.category === portfolioCatFilter;
      const q = portfolioSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

  // ==================== MAIN ADMIN SHELL ====================
  return (
    <div className="min-h-screen bg-[#0A0C0F] text-[#F4F3EF] flex flex-col">
      {/* Top Sticky Action Bar */}
      <header className="sticky top-0 z-40 bg-[#0D1015]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-base sm:text-lg font-semibold">
              {content.site.name}
              <span className="text-[#C49A52]">.</span>{" "}
              <span className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] ml-1">
                Admin
              </span>
            </span>
            <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-white/[0.05] border border-white/10 text-[#A7AEBA]">
              Depolama: {storageMode === "kv" ? "Vercel KV (Canlı)" : "Yerel JSON"}
            </span>
            {dirty && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-amber-500/15 border border-amber-500/40 text-amber-300">
                Kaydedilmemiş değişiklik
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#C49A52] text-xs font-medium text-[#E5E7EB] transition-colors"
            >
              <span>Siteyi Gör</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/12 text-xs text-[#A7AEBA] hover:text-red-300 hover:border-red-500/40 transition-colors cursor-pointer"
              title="Varsayılan içeriklere dön"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sıfırla</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs sm:text-sm hover:bg-[#DFBE82] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>Kaydet ve Yayınla</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/12 text-xs text-[#A7AEBA] hover:text-[#F4F3EF] transition-colors cursor-pointer"
              title="Çıkış yap"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md">
          <div
            className={`rounded-2xl px-4 py-3 border shadow-2xl flex items-center gap-2.5 text-sm ${
              toast.type === "ok"
                ? "bg-[#12151B] border-emerald-500/50 text-emerald-300"
                : "bg-[#12151B] border-red-500/50 text-red-300"
            }`}
          >
            {toast.type === "ok" ? (
              <Check className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3">
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-2 lg:pb-0 lg:sticky lg:top-24">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer text-left ${
                    active
                      ? "bg-[#C49A52]/15 border-[#C49A52]/60 text-[#DFBE82]"
                      : "bg-[#12151B] border-white/[0.06] text-[#A7AEBA] hover:border-white/20 hover:text-[#F4F3EF]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1">{tab.label}</span>
                  {tab.badge && (
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full bg-[#C49A52]/25 text-[#DFBE82] border border-[#C49A52]/40">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Editor Area */}
        <main className="lg:col-span-9 space-y-6 pb-20">
          {/* ================= 0. B2B MAIL MARKETING ================= */}
          {activeTab === "outreach" && <OutreachTab showToast={showToast} />}

          {/* ================= 1. GENERAL & CONTACT ================= */}
          {activeTab === "general" && (
            <div className="space-y-6">
              <SectionCard title="Marka & İletişim Bilgileri">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Marka / Ad Soyad">
                    <input
                      className={INPUT_CLS}
                      value={content.site.name}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          site: { ...p.site, name: e.target.value },
                          footer: { copyrightName: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Üst Rozet (Hero Etiketi)">
                    <input
                      className={INPUT_CLS}
                      value={content.site.roleBadge}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          site: { ...p.site, roleBadge: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="E-posta Adresi">
                    <input
                      className={INPUT_CLS}
                      value={content.site.email}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          site: { ...p.site, email: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Telefon (Görünür)">
                    <input
                      className={INPUT_CLS}
                      value={content.site.phoneDisplay}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          site: { ...p.site, phoneDisplay: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Telefon (Tıklanabilir +90...)">
                    <input
                      className={INPUT_CLS}
                      value={content.site.phoneRaw}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          site: { ...p.site, phoneRaw: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Konum / Çalışma Bilgisi (Footer)">
                    <input
                      className={INPUT_CLS}
                      value={content.site.location}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          site: { ...p.site, location: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>
                <Field label="WhatsApp Bağlantı URL'si">
                  <input
                    className={INPUT_CLS}
                    value={content.site.whatsappUrl}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        site: { ...p.site, whatsappUrl: e.target.value },
                      }))
                    }
                  />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Instagram Profil URL'si">
                    <input
                      className={INPUT_CLS}
                      placeholder="https://www.instagram.com/beratsirma.com.tr/"
                      value={content.site.instagramUrl || ""}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          site: { ...p.site, instagramUrl: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Instagram Kullanıcı Adı">
                    <input
                      className={INPUT_CLS}
                      placeholder="@beratsirma.com.tr"
                      value={content.site.instagramHandle || ""}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          site: { ...p.site, instagramHandle: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>
                <Field label="Facebook Sayfası URL'si (Opsiyonel)">
                  <input
                    className={INPUT_CLS}
                    placeholder="https://www.facebook.com/..."
                    value={content.site.facebookUrl || ""}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        site: { ...p.site, facebookUrl: e.target.value },
                      }))
                    }
                  />
                </Field>
              </SectionCard>

              <SectionCard title="Üst Menü Bağlantıları">
                <div className="space-y-2.5">
                  {content.site.navLinks.map((link, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                      <input
                        className={`${INPUT_CLS} col-span-5`}
                        value={link.label}
                        placeholder="Menü Adı"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.site.navLinks];
                            next[idx] = { ...next[idx], label: e.target.value };
                            return { ...p, site: { ...p.site, navLinks: next } };
                          })
                        }
                      />
                      <input
                        className={`${INPUT_CLS} col-span-6`}
                        value={link.href}
                        placeholder="/#hizmetler"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.site.navLinks];
                            next[idx] = { ...next[idx], href: e.target.value };
                            return { ...p, site: { ...p.site, navLinks: next } };
                          })
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            site: {
                              ...p.site,
                              navLinks: p.site.navLinks.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="col-span-1 h-9 rounded-lg border border-white/10 hover:border-red-500/50 text-red-400 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((p) => ({
                        ...p,
                        site: {
                          ...p.site,
                          navLinks: [
                            ...p.site.navLinks,
                            { label: "Yeni Link", href: "/#iletisim" },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs text-[#DFBE82] hover:underline cursor-pointer pt-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Menü Linki Ekle
                  </button>
                </div>
              </SectionCard>

              <SectionCard title="İletişim Bölümü Metinleri & Form Konuları">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Başlık (Normal Kısım)">
                    <input
                      className={INPUT_CLS}
                      value={content.contact.headingPrefix}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          contact: { ...p.contact, headingPrefix: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Başlık (Vurgulu İtalik Kısım)">
                    <input
                      className={INPUT_CLS}
                      value={content.contact.headingItalic}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          contact: { ...p.contact, headingItalic: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>
                <Field label="İletişim Açıklaması">
                  <textarea
                    rows={2}
                    className={TEXTAREA_CLS}
                    value={content.contact.subheading}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        contact: { ...p.contact, subheading: e.target.value },
                      }))
                    }
                  />
                </Field>
                <Field label="Form Konu Seçenekleri (Her satıra 1 konu)">
                  <textarea
                    rows={5}
                    className={TEXTAREA_CLS}
                    value={content.site.contactTopics.join("\n")}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        site: {
                          ...p.site,
                          contactTopics: e.target.value
                            .split("\n")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      }))
                    }
                  />
                </Field>
              </SectionCard>
            </div>
          )}

          {/* ================= 2. HERO ================= */}
          {activeTab === "hero" && (
            <div className="space-y-6">
              <SectionCard title="Ana Başlık, Açıklama ve Butonlar">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Başlık 1. Satır">
                    <input
                      className={INPUT_CLS}
                      value={content.hero.line1}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          hero: { ...p.hero, line1: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Başlık 2. Satır">
                    <input
                      className={INPUT_CLS}
                      value={content.hero.line2}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          hero: { ...p.hero, line2: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Başlık 3. Satır (Bronz İtalik)">
                    <input
                      className={INPUT_CLS}
                      value={content.hero.line3Italic}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          hero: { ...p.hero, line3Italic: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>

                <Field label="Hero Açıklama Metni">
                  <textarea
                    rows={3}
                    className={TEXTAREA_CLS}
                    value={content.hero.description}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, description: e.target.value },
                      }))
                    }
                  />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Ana Buton Metni">
                    <input
                      className={INPUT_CLS}
                      value={content.hero.primaryCta}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          hero: { ...p.hero, primaryCta: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="İkinci Buton Metni">
                    <input
                      className={INPUT_CLS}
                      value={content.hero.secondaryCta}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          hero: { ...p.hero, secondaryCta: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {content.hero.stats.map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#0A0C0F] border border-white/10 p-3 space-y-2"
                    >
                      <input
                        className={INPUT_CLS}
                        value={st.value}
                        placeholder="29+"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.hero.stats];
                            next[idx] = { ...next[idx], value: e.target.value };
                            return { ...p, hero: { ...p.hero, stats: next } };
                          })
                        }
                      />
                      <input
                        className={INPUT_CLS}
                        value={st.label}
                        placeholder="Etiket"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.hero.stats];
                            next[idx] = { ...next[idx], label: e.target.value };
                            return { ...p, hero: { ...p.hero, stats: next } };
                          })
                        }
                      />
                    </div>
                  ))}
                </div>

                <Field label="Kayan Alt Şerit (Ticker) — Her satıra 1 başlık">
                  <textarea
                    rows={4}
                    className={TEXTAREA_CLS}
                    value={content.hero.tickerItems.join("\n")}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        hero: {
                          ...p.hero,
                          tickerItems: e.target.value
                            .split("\n")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      }))
                    }
                  />
                </Field>
              </SectionCard>

              <SectionCard title="Hero Sağ Panel Önizleme Görselleri">
                <div className="space-y-4">
                  {content.hero.previewServices.map((srv, idx) => (
                    <div
                      key={srv.code}
                      className="rounded-xl bg-[#0C0E12] border border-white/10 p-4 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label={`Hizmet ${srv.code} Başlık`}>
                          <input
                            className={INPUT_CLS}
                            value={srv.title}
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.hero.previewServices];
                                next[idx] = { ...next[idx], title: e.target.value };
                                return {
                                  ...p,
                                  hero: { ...p.hero, previewServices: next },
                                };
                              })
                            }
                          />
                        </Field>
                        <Field label="Üst Etiket">
                          <input
                            className={INPUT_CLS}
                            value={srv.tag}
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.hero.previewServices];
                                next[idx] = { ...next[idx], tag: e.target.value };
                                return {
                                  ...p,
                                  hero: { ...p.hero, previewServices: next },
                                };
                              })
                            }
                          />
                        </Field>
                      </div>
                      <Field label="Kısa Altyazı">
                        <input
                          className={INPUT_CLS}
                          value={srv.caption}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.hero.previewServices];
                              next[idx] = { ...next[idx], caption: e.target.value };
                              return {
                                ...p,
                                hero: { ...p.hero, previewServices: next },
                              };
                            })
                          }
                        />
                      </Field>
                      <ImageField
                        label="Önizleme Görseli"
                        value={srv.image}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...p.hero.previewServices];
                            next[idx] = { ...next[idx], image: url };
                            return {
                              ...p,
                              hero: { ...p.hero, previewServices: next },
                            };
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* ================= 3. PROBLEMS & SOLUTIONS ================= */}
          {activeTab === "problems" && (
            <div className="space-y-6">
              <SectionCard title="Bölüm Başlığı ve Sabit Görüşme Kartı">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Field label="Başlık Başı">
                    <input
                      className={INPUT_CLS}
                      value={content.problems.headingPrefix}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          problems: { ...p.problems, headingPrefix: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="İtalik Vurgu">
                    <input
                      className={INPUT_CLS}
                      value={content.problems.headingItalic}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          problems: { ...p.problems, headingItalic: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Başlık Sonu">
                    <input
                      className={INPUT_CLS}
                      value={content.problems.headingSuffix}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          problems: { ...p.problems, headingSuffix: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>
                <Field label="Bölüm Alt Açıklaması">
                  <textarea
                    rows={2}
                    className={TEXTAREA_CLS}
                    value={content.problems.subheading}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        problems: { ...p.problems, subheading: e.target.value },
                      }))
                    }
                  />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Kutu Metni">
                    <input
                      className={INPUT_CLS}
                      value={content.problems.ctaText}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          problems: { ...p.problems, ctaText: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Buton Metni">
                    <input
                      className={INPUT_CLS}
                      value={content.problems.ctaButton}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          problems: { ...p.problems, ctaButton: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>
              </SectionCard>

              <SectionCard
                title="Sorun & Çözüm Kartları"
                action={
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((p) => {
                        const num = `0${p.problems.items.length + 1}`;
                        return {
                          ...p,
                          problems: {
                            ...p.problems,
                            items: [
                              ...p.problems.items,
                              {
                                code: num,
                                problemTitle: "Yeni Sorun Başlığı",
                                problemDesc: "Sorunun kısa açıklaması...",
                                solutionTitle: "Yeni Çözüm Başlığı",
                                solutionDesc: "Çözüm açıklaması...",
                              },
                            ],
                          },
                        };
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C49A52] text-[#0A0C0F] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Kart Ekle
                  </button>
                }
              >
                <div className="space-y-4">
                  {content.problems.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#0C0E12] border border-white/10 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#DFBE82]">
                          KART {item.code}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => ({
                              ...p,
                              problems: {
                                ...p.problems,
                                items: p.problems.items.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                          className="text-xs text-red-400 hover:underline cursor-pointer inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Sil
                        </button>
                      </div>
                      <Field label="Sorun Başlığı">
                        <input
                          className={INPUT_CLS}
                          value={item.problemTitle}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.problems.items];
                              next[idx] = { ...next[idx], problemTitle: e.target.value };
                              return { ...p, problems: { ...p.problems, items: next } };
                            })
                          }
                        />
                      </Field>
                      <Field label="Sorun Açıklaması">
                        <textarea
                          rows={2}
                          className={TEXTAREA_CLS}
                          value={item.problemDesc}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.problems.items];
                              next[idx] = { ...next[idx], problemDesc: e.target.value };
                              return { ...p, problems: { ...p.problems, items: next } };
                            })
                          }
                        />
                      </Field>
                      <Field label="Çözüm Başlığı">
                        <input
                          className={INPUT_CLS}
                          value={item.solutionTitle}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.problems.items];
                              next[idx] = { ...next[idx], solutionTitle: e.target.value };
                              return { ...p, problems: { ...p.problems, items: next } };
                            })
                          }
                        />
                      </Field>
                      <Field label="Çözüm Açıklaması">
                        <textarea
                          rows={2}
                          className={TEXTAREA_CLS}
                          value={item.solutionDesc}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.problems.items];
                              next[idx] = { ...next[idx], solutionDesc: e.target.value };
                              return { ...p, problems: { ...p.problems, items: next } };
                            })
                          }
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* ================= 4. SERVICES ================= */}
          {activeTab === "services" && (
            <div className="space-y-6">
              <SectionCard
                title="Hizmet Alanları"
                action={
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((p) => {
                        const n = p.servicesSection.items.length + 1;
                        return {
                          ...p,
                          servicesSection: {
                            ...p.servicesSection,
                            items: [
                              ...p.servicesSection.items,
                              {
                                id: `hizmet-${Date.now()}`,
                                number: n < 10 ? `0${n}` : `${n}`,
                                tag: "YENİ HİZMET",
                                title: "Yeni Hizmet Başlığı",
                                plainSummary: "Hizmetin kısa ve anlaşılır özeti...",
                                visual: "/services/sosyal-medya.jpg",
                                items: [
                                  {
                                    name: "Alt Hizmet 1",
                                    desc: "Açıklama...",
                                  },
                                ],
                                companyBenefit: "İşletmeye sağladığı somut fayda...",
                                contactTopic: "Yeni Hizmet Başlığı",
                              },
                            ],
                          },
                        };
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C49A52] text-[#0A0C0F] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Hizmet Ekle
                  </button>
                }
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4 border-b border-white/10">
                  <Field label="Bölüm Başlık Başı">
                    <input
                      className={INPUT_CLS}
                      value={content.servicesSection.headingPrefix}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          servicesSection: {
                            ...p.servicesSection,
                            headingPrefix: e.target.value,
                          },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Bölüm Başlık İtalik">
                    <input
                      className={INPUT_CLS}
                      value={content.servicesSection.headingItalic}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          servicesSection: {
                            ...p.servicesSection,
                            headingItalic: e.target.value,
                          },
                        }))
                      }
                    />
                  </Field>
                </div>

                <div className="space-y-5 pt-2">
                  {content.servicesSection.items.map((srv, idx) => (
                    <div
                      key={srv.id}
                      className="rounded-2xl bg-[#0C0E12] border border-white/10 p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#DFBE82]">
                          HİZMET {srv.number}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => ({
                              ...p,
                              servicesSection: {
                                ...p.servicesSection,
                                items: p.servicesSection.items.filter(
                                  (_, i) => i !== idx
                                ),
                              },
                            }))
                          }
                          className="text-xs text-red-400 hover:underline cursor-pointer inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Hizmeti Sil
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Hizmet Başlığı">
                          <input
                            className={INPUT_CLS}
                            value={srv.title}
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.servicesSection.items];
                                next[idx] = { ...next[idx], title: e.target.value };
                                return {
                                  ...p,
                                  servicesSection: {
                                    ...p.servicesSection,
                                    items: next,
                                  },
                                };
                              })
                            }
                          />
                        </Field>
                        <Field label="Üst Etiket">
                          <input
                            className={INPUT_CLS}
                            value={srv.tag}
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.servicesSection.items];
                                next[idx] = { ...next[idx], tag: e.target.value };
                                return {
                                  ...p,
                                  servicesSection: {
                                    ...p.servicesSection,
                                    items: next,
                                  },
                                };
                              })
                            }
                          />
                        </Field>
                      </div>

                      <Field label="Genel Açıklama">
                        <textarea
                          rows={2}
                          className={TEXTAREA_CLS}
                          value={srv.plainSummary}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.servicesSection.items];
                              next[idx] = { ...next[idx], plainSummary: e.target.value };
                              return {
                                ...p,
                                servicesSection: {
                                  ...p.servicesSection,
                                  items: next,
                                },
                              };
                            })
                          }
                        />
                      </Field>

                      <ImageField
                        label="Hizmet Görseli"
                        value={srv.visual}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...p.servicesSection.items];
                            next[idx] = { ...next[idx], visual: url };
                            return {
                              ...p,
                              servicesSection: {
                                ...p.servicesSection,
                                items: next,
                              },
                            };
                          })
                        }
                      />

                      <Field label="Amacı & Faydası">
                        <input
                          className={INPUT_CLS}
                          value={srv.companyBenefit}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.servicesSection.items];
                              next[idx] = {
                                ...next[idx],
                                companyBenefit: e.target.value,
                              };
                              return {
                                ...p,
                                servicesSection: {
                                  ...p.servicesSection,
                                  items: next,
                                },
                              };
                            })
                          }
                        />
                      </Field>

                      {/* Sub-items */}
                      <div className="space-y-2 pt-2 border-t border-white/10">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase text-[#9CA3AF]">
                            ALT HİZMET MADDELERİ
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateContent((p) => {
                                const next = [...p.servicesSection.items];
                                next[idx] = {
                                  ...next[idx],
                                  items: [
                                    ...next[idx].items,
                                    { name: "Yeni Madde", desc: "Kısa açıklama" },
                                  ],
                                };
                                return {
                                  ...p,
                                  servicesSection: {
                                    ...p.servicesSection,
                                    items: next,
                                  },
                                };
                              })
                            }
                            className="text-xs text-[#DFBE82] hover:underline cursor-pointer inline-flex items-center gap-1"
                          >
                            <Plus className="w-3 h-3" /> Madde Ekle
                          </button>
                        </div>

                        {srv.items.map((sub, subIdx) => (
                          <div
                            key={subIdx}
                            className="grid grid-cols-12 gap-2 items-center"
                          >
                            <input
                              className={`${INPUT_CLS} col-span-4`}
                              value={sub.name}
                              onChange={(e) =>
                                updateContent((p) => {
                                  const next = [...p.servicesSection.items];
                                  const subList = [...next[idx].items];
                                  subList[subIdx] = {
                                    ...subList[subIdx],
                                    name: e.target.value,
                                  };
                                  next[idx] = { ...next[idx], items: subList };
                                  return {
                                    ...p,
                                    servicesSection: {
                                      ...p.servicesSection,
                                      items: next,
                                    },
                                  };
                                })
                              }
                            />
                            <input
                              className={`${INPUT_CLS} col-span-7`}
                              value={sub.desc}
                              onChange={(e) =>
                                updateContent((p) => {
                                  const next = [...p.servicesSection.items];
                                  const subList = [...next[idx].items];
                                  subList[subIdx] = {
                                    ...subList[subIdx],
                                    desc: e.target.value,
                                  };
                                  next[idx] = { ...next[idx], items: subList };
                                  return {
                                    ...p,
                                    servicesSection: {
                                      ...p.servicesSection,
                                      items: next,
                                    },
                                  };
                                })
                              }
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateContent((p) => {
                                  const next = [...p.servicesSection.items];
                                  next[idx] = {
                                    ...next[idx],
                                    items: next[idx].items.filter(
                                      (_, i) => i !== subIdx
                                    ),
                                  };
                                  return {
                                    ...p,
                                    servicesSection: {
                                      ...p.servicesSection,
                                      items: next,
                                    },
                                  };
                                })
                              }
                              className="col-span-1 h-9 rounded-lg border border-white/10 hover:border-red-500/50 text-red-400 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* ================= 5. REFERENCES ================= */}
          {activeTab === "references" && (
            <SectionCard
              title={`Referans Markalar (${content.referencesSection.items.length})`}
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateContent((p) => ({
                      ...p,
                      referencesSection: {
                        ...p.referencesSection,
                        items: [
                          { name: "Yeni Firma", logo: "/references/erdeger.svg" },
                          ...p.referencesSection.items,
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C49A52] text-[#0A0C0F] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Referans Ekle
                </button>
              }
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {content.referencesSection.items.map((ref, idx) => (
                  <div
                    key={`${ref.name}-${idx}`}
                    className="rounded-xl bg-[#0C0E12] border border-white/10 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        className={INPUT_CLS}
                        value={ref.name}
                        placeholder="Firma Adı"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.referencesSection.items];
                            next[idx] = { ...next[idx], name: e.target.value };
                            return {
                              ...p,
                              referencesSection: {
                                ...p.referencesSection,
                                items: next,
                              },
                            };
                          })
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            referencesSection: {
                              ...p.referencesSection,
                              items: p.referencesSection.items.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          }))
                        }
                        className="h-9 w-9 shrink-0 rounded-lg border border-white/10 hover:border-red-500/50 text-red-400 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <ImageField
                      label="Logo Dosyası"
                      value={ref.logo}
                      previewBg="light"
                      onChange={(url) =>
                        updateContent((p) => {
                          const next = [...p.referencesSection.items];
                          next[idx] = { ...next[idx], logo: url };
                          return {
                            ...p,
                            referencesSection: {
                              ...p.referencesSection,
                              items: next,
                            },
                          };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {/* ================= 6. PORTFOLIO ================= */}
          {activeTab === "portfolio" && (
            <div className="space-y-6">
              <SectionCard
                title={`Portfolyo Çalışmaları (${content.portfolioSection.items.length})`}
                action={
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((p) => {
                        const newItem: ArchiveItem = {
                          id: `work-${Date.now()}`,
                          title: "Yeni Çalışma Başlığı",
                          client: "Firma Adı",
                          category: "Kampanya & Sosyal Medya",
                          type: "image",
                          image: "/portfolio/sm-atiker.jpg",
                          featuredOnHome: true,
                          fit: "cover",
                        };
                        return {
                          ...p,
                          portfolioSection: {
                            ...p.portfolioSection,
                            items: [newItem, ...p.portfolioSection.items],
                          },
                        };
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C49A52] text-[#0A0C0F] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Yeni İş Ekle
                  </button>
                }
              >
                {/* Search & Category Filter inside Admin */}
                <div className="flex flex-col sm:flex-row gap-3 pb-4 border-b border-white/10">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#7A8291] absolute left-3 top-2.5" />
                    <input
                      className={`${INPUT_CLS} pl-9`}
                      placeholder="Başlık veya firma ara..."
                      value={portfolioSearch}
                      onChange={(e) => setPortfolioSearch(e.target.value)}
                    />
                  </div>
                  <select
                    value={portfolioCatFilter}
                    onChange={(e) =>
                      setPortfolioCatFilter(e.target.value as ArchiveCategory)
                    }
                    className="rounded-lg bg-[#0A0C0F] border border-white/12 px-3 py-2 text-sm text-[#F4F3EF] focus:outline-none focus:border-[#C49A52]"
                  >
                    {ARCHIVE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                  {filteredPortfolio.map(({ item, originalIdx }) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#0C0E12] border border-white/10 p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <label className="inline-flex items-center gap-1.5 text-xs text-[#DFBE82] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(item.featuredOnHome)}
                              onChange={(e) =>
                                updateContent((p) => {
                                  const next = [...p.portfolioSection.items];
                                  next[originalIdx] = {
                                    ...next[originalIdx],
                                    featuredOnHome: e.target.checked,
                                  };
                                  return {
                                    ...p,
                                    portfolioSection: {
                                      ...p.portfolioSection,
                                      items: next,
                                    },
                                  };
                                })
                              }
                              className="accent-[#C49A52]"
                            />
                            Ana Sayfada Öne Çıkar
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => ({
                              ...p,
                              portfolioSection: {
                                ...p.portfolioSection,
                                items: p.portfolioSection.items.filter(
                                  (_, i) => i !== originalIdx
                                ),
                              },
                            }))
                          }
                          className="text-xs text-red-400 hover:underline cursor-pointer inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Sil
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <Field label="Başlık">
                          <input
                            className={INPUT_CLS}
                            value={item.title}
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.portfolioSection.items];
                                next[originalIdx] = {
                                  ...next[originalIdx],
                                  title: e.target.value,
                                };
                                return {
                                  ...p,
                                  portfolioSection: {
                                    ...p.portfolioSection,
                                    items: next,
                                  },
                                };
                              })
                            }
                          />
                        </Field>
                        <Field label="Firma / Müşteri">
                          <input
                            className={INPUT_CLS}
                            value={item.client}
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.portfolioSection.items];
                                next[originalIdx] = {
                                  ...next[originalIdx],
                                  client: e.target.value,
                                };
                                return {
                                  ...p,
                                  portfolioSection: {
                                    ...p.portfolioSection,
                                    items: next,
                                  },
                                };
                              })
                            }
                          />
                        </Field>
                        <Field label="Kategori">
                          <select
                            value={item.category}
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.portfolioSection.items];
                                next[originalIdx] = {
                                  ...next[originalIdx],
                                  category: e.target.value as Exclude<
                                    ArchiveCategory,
                                    "Tümü"
                                  >,
                                };
                                return {
                                  ...p,
                                  portfolioSection: {
                                    ...p.portfolioSection,
                                    items: next,
                                  },
                                };
                              })
                            }
                            className={INPUT_CLS}
                          >
                            {ARCHIVE_CATEGORIES.filter((c) => c !== "Tümü").map(
                              (c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              )
                            )}
                          </select>
                        </Field>
                        <Field label="Tür">
                          <select
                            value={item.type}
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.portfolioSection.items];
                                next[originalIdx] = {
                                  ...next[originalIdx],
                                  type: e.target.value as "image" | "video" | "pdf",
                                };
                                return {
                                  ...p,
                                  portfolioSection: {
                                    ...p.portfolioSection,
                                    items: next,
                                  },
                                };
                              })
                            }
                            className={INPUT_CLS}
                          >
                            <option value="image">Görsel</option>
                            <option value="video">YouTube Video</option>
                            <option value="pdf">PDF Katalog</option>
                          </select>
                        </Field>
                      </div>

                      <ImageField
                        label="Kapak / Çalışma Görseli"
                        value={item.image}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...p.portfolioSection.items];
                            next[originalIdx] = {
                              ...next[originalIdx],
                              image: url,
                            };
                            return {
                              ...p,
                              portfolioSection: {
                                ...p.portfolioSection,
                                items: next,
                              },
                            };
                          })
                        }
                      />

                      {item.type === "video" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <Field label="YouTube Video ID (örn: _emCszaemfw)">
                            <input
                              className={INPUT_CLS}
                              value={item.youtubeId || ""}
                              placeholder="YouTube video ID"
                              onChange={(e) =>
                                updateContent((p) => {
                                  const next = [...p.portfolioSection.items];
                                  next[originalIdx] = {
                                    ...next[originalIdx],
                                    youtubeId: e.target.value.trim(),
                                  };
                                  return {
                                    ...p,
                                    portfolioSection: {
                                      ...p.portfolioSection,
                                      items: next,
                                    },
                                  };
                                })
                              }
                            />
                          </Field>
                          <Field label="veya Direkt MP4 Video URL">
                            <input
                              className={INPUT_CLS}
                              value={item.videoUrl || ""}
                              placeholder="https://.../video.mp4"
                              onChange={(e) =>
                                updateContent((p) => {
                                  const next = [...p.portfolioSection.items];
                                  next[originalIdx] = {
                                    ...next[originalIdx],
                                    videoUrl: e.target.value.trim(),
                                  };
                                  return {
                                    ...p,
                                    portfolioSection: {
                                      ...p.portfolioSection,
                                      items: next,
                                    },
                                  };
                                })
                              }
                            />
                          </Field>
                        </div>
                      )}

                      {item.type === "pdf" && (
                        <Field label="PDF Dosya URL">
                          <input
                            className={INPUT_CLS}
                            value={item.pdfUrl || ""}
                            placeholder="https://.../katalog.pdf"
                            onChange={(e) =>
                              updateContent((p) => {
                                const next = [...p.portfolioSection.items];
                                next[originalIdx] = {
                                  ...next[originalIdx],
                                  pdfUrl: e.target.value.trim(),
                                };
                                return {
                                  ...p,
                                  portfolioSection: {
                                    ...p.portfolioSection,
                                    items: next,
                                  },
                                };
                              })
                            }
                          />
                        </Field>
                      )}
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                title="Instagram Reels Linkleri"
                action={
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((p) => ({
                        ...p,
                        portfolioSection: {
                          ...p.portfolioSection,
                          reelsLinks: [
                            ...p.portfolioSection.reelsLinks,
                            { title: "Yeni Instagram Reels", url: "https://instagram.com/..." },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C49A52] text-[#0A0C0F] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Reels Ekle
                  </button>
                }
              >
                <div className="space-y-2.5">
                  {content.portfolioSection.reelsLinks.map((reel, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                      <input
                        className={`${INPUT_CLS} col-span-5`}
                        value={reel.title}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.portfolioSection.reelsLinks];
                            next[idx] = { ...next[idx], title: e.target.value };
                            return {
                              ...p,
                              portfolioSection: {
                                ...p.portfolioSection,
                                reelsLinks: next,
                              },
                            };
                          })
                        }
                      />
                      <input
                        className={`${INPUT_CLS} col-span-6`}
                        value={reel.url}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.portfolioSection.reelsLinks];
                            next[idx] = { ...next[idx], url: e.target.value };
                            return {
                              ...p,
                              portfolioSection: {
                                ...p.portfolioSection,
                                reelsLinks: next,
                              },
                            };
                          })
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            portfolioSection: {
                              ...p.portfolioSection,
                              reelsLinks: p.portfolioSection.reelsLinks.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          }))
                        }
                        className="col-span-1 h-9 rounded-lg border border-white/10 hover:border-red-500/50 text-red-400 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* ================= 7. ABOUT ================= */}
          {activeTab === "about" && (
            <div className="space-y-6">
              <SectionCard title="Hakkımda Başlık ve Biyografi Paragrafları">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Başlık (Normal)">
                    <input
                      className={INPUT_CLS}
                      value={content.about.headingPrefix}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          about: { ...p.about, headingPrefix: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Başlık (İtalik Vurgu)">
                    <input
                      className={INPUT_CLS}
                      value={content.about.headingItalic}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          about: { ...p.about, headingItalic: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>

                <div className="space-y-3">
                  {content.about.paragraphs.map((para, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
                        <span>Paragraf {idx + 1}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => ({
                              ...p,
                              about: {
                                ...p.about,
                                paragraphs: p.about.paragraphs.filter(
                                  (_, i) => i !== idx
                                ),
                              },
                            }))
                          }
                          className="text-red-400 hover:underline cursor-pointer"
                        >
                          Sil
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        className={TEXTAREA_CLS}
                        value={para}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.about.paragraphs];
                            next[idx] = e.target.value;
                            return { ...p, about: { ...p.about, paragraphs: next } };
                          })
                        }
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((p) => ({
                        ...p,
                        about: {
                          ...p.about,
                          paragraphs: [...p.about.paragraphs, "Yeni paragraf..."],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs text-[#DFBE82] hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Paragraf Ekle
                  </button>
                </div>
              </SectionCard>

              <SectionCard title="Sağ Sütun Yetkinlik Kartları">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.about.credentials.map((cred, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#0C0E12] border border-white/10 p-4 space-y-2.5"
                    >
                      <span className="font-mono text-xs text-[#DFBE82]">
                        {cred.code}
                      </span>
                      <input
                        className={INPUT_CLS}
                        value={cred.title}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.about.credentials];
                            next[idx] = { ...next[idx], title: e.target.value };
                            return { ...p, about: { ...p.about, credentials: next } };
                          })
                        }
                      />
                      <textarea
                        rows={2}
                        className={TEXTAREA_CLS}
                        value={cred.desc}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.about.credentials];
                            next[idx] = { ...next[idx], desc: e.target.value };
                            return { ...p, about: { ...p.about, credentials: next } };
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* Small footer note */}
          <div className="rounded-2xl bg-[#12151B] border border-white/[0.07] p-4 flex items-start gap-3 text-xs text-[#9CA3AF]">
            <FileText className="w-4 h-4 text-[#C49A52] shrink-0 mt-0.5" />
            <p>
              <strong className="text-[#E5E7EB]">Canlı Yayın İpucu:</strong> Yerelde
              tüm değişiklikler anında <code className="text-[#DFBE82]">src/data/cms-content.json</code>{" "}
              dosyasına kaydedilir. Vercel&apos;de canlıya aldıktan sonra panelden
              kalıcı düzenleme yapmak için Vercel Marketplace&apos;ten ücretsiz{" "}
              <strong className="text-[#E5E7EB]">Upstash Redis</strong> bağlamanız
              yeterlidir (kod değişikliği gerekmez).
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-[#12151B] border border-white/[0.09] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
        <h2 className="text-base font-semibold text-[#F4F3EF]">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs text-[#A7AEBA]">{label}</label>
      {children}
    </div>
  );
}
