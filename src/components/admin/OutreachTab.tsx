"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  BellRing,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileSpreadsheet,
  Flame,
  Loader2,
  Mail,
  MapPin,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Send,
  Settings2,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import type {
  OutreachCity,
  OutreachData,
  OutreachRecord,
  OutreachSettings,
  OutreachStatus,
  OutreachTemplate,
} from "@/types/outreach";
import {
  OUTREACH_STATUS_META,
  renderTemplateString,
} from "@/data/outreach-templates";

type SubTab = "compose" | "history" | "templates";
type ComposeMode = "single" | "batch";

interface BatchRecipient {
  company: string;
  contactName: string;
  email: string;
  city: OutreachCity;
  customNote: string;
  valid: boolean;
  duplicate: boolean;
  reason?: string;
}

const INPUT_CLS =
  "w-full rounded-lg bg-[#0A0C0F] border border-white/12 px-3 py-2 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors";

const TEXTAREA_CLS =
  "w-full rounded-lg bg-[#0A0C0F] border border-white/12 px-3 py-2 text-sm text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52] transition-colors resize-y";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function daysSince(iso: string): number {
  const diffMs = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

function formatDateTr(iso: string): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      timeZone: "Europe/Istanbul",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function parseCity(raw: string | undefined, fallback: OutreachCity): OutreachCity {
  const v = (raw || "").trim().toLowerCase();
  if (!v) return fallback;
  if (v.includes("yalova") && v.includes("kocaeli")) return "Kocaeli & Yalova";
  if (v.includes("yalova") || v.includes("altınova") || v.includes("altinova") || v.includes("çiftlikköy") || v.includes("termal")) {
    return "Yalova";
  }
  if (
    v.includes("kocaeli") ||
    v.includes("izmit") ||
    v.includes("gebze") ||
    v.includes("dilovası") ||
    v.includes("dilovasi") ||
    v.includes("başiskele") ||
    v.includes("kartepe") ||
    v.includes("körfez") ||
    v.includes("gölcük") ||
    v.includes("çayırova")
  ) {
    return "Kocaeli";
  }
  return fallback;
}

export function OutreachTab({
  showToast,
}: {
  showToast: (type: "ok" | "err", text: string) => void;
}) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<OutreachData | null>(null);
  const [sentToday, setSentToday] = useState(0);
  const [hasResendKey, setHasResendKey] = useState(true);
  const [mailerProvider, setMailerProvider] = useState<"smtp" | "resend" | "preview">("resend");
  const [mailerLabel, setMailerLabel] = useState("Resend API");
  const [fromEmail, setFromEmail] = useState("iletisim@beratsirma.com.tr");
  const [fromAddress, setFromAddress] = useState("Berat Sırma <iletisim@beratsirma.com.tr>");

  const [subTab, setSubTab] = useState<SubTab>("compose");
  const [composeMode, setComposeMode] = useState<ComposeMode>("single");

  // Composer state
  const [selectedTemplateId, setSelectedTemplateId] = useState("sanayi");
  const [city, setCity] = useState<OutreachCity>("Kocaeli");
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [customNote, setCustomNote] = useState("");
  const [allowDuplicate, setAllowDuplicate] = useState(false);
  const [subjectDraft, setSubjectDraft] = useState("");
  const [bodyDraft, setBodyDraft] = useState("");
  const [testEmail, setTestEmail] = useState("sirma_berat@hotmail.com");
  const [sending, setSending] = useState(false);
  const [sendingTest, setSendingTest] = useState(false);

  // Batch composer state
  const [batchRaw, setBatchRaw] = useState("");
  const [batchRunning, setBatchRunning] = useState(false);
  const [batchProgress, setBatchProgress] = useState<{
    done: number;
    total: number;
    ok: number;
    failed: number;
    currentCompany: string;
  } | null>(null);

  // History / CRM filters
  const [historyFilter, setHistoryFilter] = useState<"all" | "due" | OutreachStatus>("all");
  const [historyCityFilter, setHistoryCityFilter] = useState<"Tümü" | OutreachCity>("Tümü");
  const [historySectorFilter, setHistorySectorFilter] = useState<string>("Tümü");
  const [historySearch, setHistorySearch] = useState("");
  const [updatingRecordId, setUpdatingRecordId] = useState<string | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteText, setEditingNoteText] = useState("");

  // Follow-up modal state
  const [followUpModal, setFollowUpModal] = useState<{
    record: OutreachRecord;
    subject: string;
    body: string;
  } | null>(null);
  const [sendingFollowUp, setSendingFollowUp] = useState(false);

  // Templates & settings editor state
  const [settingsDraft, setSettingsDraft] = useState<OutreachSettings | null>(null);
  const [templatesDraft, setTemplatesDraft] = useState<OutreachTemplate[]>([]);
  const [editingTemplateId, setEditingTemplateId] = useState("sanayi");
  const [savingSettings, setSavingSettings] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/outreach", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "B2B mail verileri alınamadı.");
      const loaded = json.data as OutreachData;
      setData(loaded);
      setSentToday(json.sentToday || 0);
      setHasResendKey(Boolean(json.hasResendKey));
      if (json.mailerProvider) setMailerProvider(json.mailerProvider);
      if (json.mailerLabel) setMailerLabel(json.mailerLabel);
      if (json.fromEmail) setFromEmail(json.fromEmail);
      if (json.fromAddress) setFromAddress(json.fromAddress);

      setSettingsDraft({ ...loaded.settings });
      setTemplatesDraft(loaded.templates.map((t) => ({ ...t })));

      const activeTpl =
        loaded.templates.find((t) => t.id === selectedTemplateId) ||
        loaded.templates[0];
      if (activeTpl) {
        setSubjectDraft(activeTpl.subject);
        setBodyDraft(activeTpl.body);
      }
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "B2B mail paneli yüklenemedi."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const primaryTemplates = useMemo(
    () => (data?.templates || []).filter((t) => !t.isFollowUp),
    [data]
  );

  const followUpTemplate = useMemo(
    () => (data?.templates || []).find((t) => t.isFollowUp),
    [data]
  );

  const selectedTemplate = useMemo(
    () =>
      (data?.templates || []).find((t) => t.id === selectedTemplateId) ||
      primaryTemplates[0],
    [data, selectedTemplateId, primaryTemplates]
  );

  const handleSelectSectorTemplate = (tpl: OutreachTemplate) => {
    setSelectedTemplateId(tpl.id);
    setSubjectDraft(tpl.subject);
    setBodyDraft(tpl.body);
  };

  const existingEmailSet = useMemo(() => {
    const s = new Set<string>();
    for (const r of data?.records || []) {
      s.add(r.email.trim().toLowerCase());
    }
    return s;
  }, [data]);

  const singleIsDuplicate = useMemo(() => {
    const clean = email.trim().toLowerCase();
    return Boolean(clean && existingEmailSet.has(clean));
  }, [email, existingEmailSet]);

  // Live rendered preview for single mode
  const renderedSubject = useMemo(
    () =>
      renderTemplateString(subjectDraft, {
        company: company || "Örnek Makine A.Ş.",
        contactName,
        city,
        customNote,
      }),
    [subjectDraft, company, contactName, city, customNote]
  );

  const renderedBody = useMemo(
    () =>
      renderTemplateString(bodyDraft, {
        company: company || "Örnek Makine A.Ş.",
        contactName,
        city,
        customNote,
      }),
    [bodyDraft, company, contactName, city, customNote]
  );

  // Parsed batch recipients
  const parsedBatch: BatchRecipient[] = useMemo(() => {
    const lines = batchRaw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const seenInBatch = new Set<string>();

    return lines.map((line) => {
      // Support semicolon, tab, or comma separation
      const sep = line.includes("\t")
        ? "\t"
        : line.includes(";")
          ? ";"
          : ",";
      const parts = line.split(sep).map((p) => p.trim());

      // Allow 2-column (Firma ; Email) or 3+ column (Firma ; Yetkili ; Email ; Şehir ; Özel Not)
      let comp = "";
      let contact = "";
      let mail = "";
      let rowCity: OutreachCity = city;
      let note = "";

      if (parts.length === 2) {
        comp = parts[0];
        mail = parts[1].toLowerCase();
      } else if (parts.length >= 3) {
        // Check if 2nd part is already email (Firma ; Email ; Şehir)
        if (EMAIL_REGEX.test(parts[1])) {
          comp = parts[0];
          mail = parts[1].toLowerCase();
          rowCity = parseCity(parts[2], city);
          note = parts[3] || "";
        } else {
          comp = parts[0];
          contact = parts[1];
          mail = (parts[2] || "").toLowerCase();
          rowCity = parseCity(parts[3], city);
          note = parts[4] || "";
        }
      } else {
        comp = parts[0] || "";
      }

      const validEmail = EMAIL_REGEX.test(mail);
      const dupExisting = validEmail && existingEmailSet.has(mail);
      const dupBatch = validEmail && seenInBatch.has(mail);
      if (validEmail) seenInBatch.add(mail);

      let reason: string | undefined;
      if (!comp) reason = "Firma adı eksik";
      else if (!validEmail) reason = "Geçersiz e-posta";
      else if (dupBatch) reason = "Listede tekrar ediyor";
      else if (dupExisting) reason = "Daha önce mail atılmış";

      return {
        company: comp,
        contactName: contact,
        email: mail,
        city: rowCity,
        customNote: note,
        valid: Boolean(comp && validEmail && !dupBatch && !dupExisting),
        duplicate: dupExisting || dupBatch,
        reason,
      };
    });
  }, [batchRaw, city, existingEmailSet]);

  const validBatchRows = useMemo(
    () => parsedBatch.filter((r) => r.valid),
    [parsedBatch]
  );

  // KPIs
  const kpis = useMemo(() => {
    const records = data?.records || [];
    const followDays = data?.settings.followUpDays || 3;
    const kocaeliCount = records.filter((r) => r.city === "Kocaeli").length;
    const yalovaCount = records.filter((r) => r.city === "Yalova").length;
    const dueFollowUps = records.filter(
      (r) => r.status === "sent" && !r.followUpSentAt && daysSince(r.sentAt) >= followDays
    );
    const positiveCount = records.filter(
      (r) => r.status === "replied" || r.status === "meeting" || r.status === "won"
    ).length;

    return {
      total: records.length,
      kocaeliCount,
      yalovaCount,
      dueCount: dueFollowUps.length,
      positiveCount,
    };
  }, [data]);

  const filteredHistory = useMemo(() => {
    const records = data?.records || [];
    const followDays = data?.settings.followUpDays || 3;
    const q = historySearch.trim().toLowerCase();

    return records.filter((r) => {
      if (historyFilter === "due") {
        if (r.status !== "sent" || r.followUpSentAt || daysSince(r.sentAt) < followDays) {
          return false;
        }
      } else if (historyFilter !== "all" && r.status !== historyFilter) {
        return false;
      }

      if (historyCityFilter !== "Tümü" && r.city !== historyCityFilter) {
        return false;
      }

      if (historySectorFilter !== "Tümü" && r.sectorId !== historySectorFilter) {
        return false;
      }

      if (q) {
        const hit =
          r.company.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.contactName.toLowerCase().includes(q) ||
          r.sectorName.toLowerCase().includes(q) ||
          r.notes.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [data, historyFilter, historyCityFilter, historySectorFilter, historySearch]);

  // Actions
  const handleFixReplyToSameDomain = async () => {
    if (!data) return;
    setSavingSettings(true);
    try {
      const targetReplyTo = fromEmail || "iletisim@beratsirma.com.tr";
      const res = await fetch("/api/admin/outreach", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          settings: { replyTo: targetReplyTo },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Ayar güncellenemedi.");
      const saved = json.data as OutreachData;
      setData(saved);
      setSettingsDraft({ ...saved.settings });
      showToast(
        "ok",
        `Yanıt adresi ${targetReplyTo} olarak güncellendi.`
      );
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Güncelleme hatası.");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleResetAllTemplates = async () => {
    if (
      !window.confirm(
        "Tüm 11 şablon spam-dostu (UTM'siz, tek temiz linkli) güncel varsayılan haline sıfırlansın mı?"
      )
    ) {
      return;
    }
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resetAllTemplates: true }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Sıfırlanamadı.");
      const saved = json.data as OutreachData;
      setData(saved);
      setTemplatesDraft(saved.templates.map((t) => ({ ...t })));
      const updatedActive = saved.templates.find((t) => t.id === selectedTemplateId);
      if (updatedActive) {
        setSubjectDraft(updatedActive.subject);
        setBodyDraft(updatedActive.body);
      }
      showToast("ok", "Tüm 11 şablon spam-dostu güncel varsayılana sıfırlandı!");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Sıfırlama hatası.");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSendTest = async () => {
    if (!data || !selectedTemplate) return;
    const cleanTestEmail = testEmail.trim();
    if (!EMAIL_REGEX.test(cleanTestEmail)) {
      showToast("err", "Lütfen geçerli bir test e-posta adresi yazın.");
      return;
    }
    setSendingTest(true);
    try {
      const res = await fetch("/api/admin/outreach/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isTest: true,
          email: cleanTestEmail,
          company: company || "Örnek Makine A.Ş.",
          contactName,
          city,
          sectorId: selectedTemplate.id,
          sectorName: selectedTemplate.shortName,
          templateId: selectedTemplate.id,
          subject: renderedSubject,
          bodyText: renderedBody,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Test maili gönderilemedi.");
      showToast("ok", json.message || "Test maili gönderildi!");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Test hatası.");
    } finally {
      setSendingTest(false);
    }
  };

  const handleSendSingle = async () => {
    if (!data || !selectedTemplate) return;
    if (!company.trim()) {
      showToast("err", "Lütfen firma adını yazın.");
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      showToast("err", "Lütfen geçerli bir e-posta adresi girin.");
      return;
    }

    const finalSub = renderTemplateString(subjectDraft, {
      company,
      contactName,
      city,
      customNote,
    });
    const finalBody = renderTemplateString(bodyDraft, {
      company,
      contactName,
      city,
      customNote,
    });

    setSending(true);
    try {
      const res = await fetch("/api/admin/outreach/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: company.trim(),
          contactName: contactName.trim(),
          email: email.trim(),
          city,
          sectorId: selectedTemplate.id,
          sectorName: selectedTemplate.shortName,
          templateId: selectedTemplate.id,
          subject: finalSub,
          bodyText: finalBody,
          customNote: customNote.trim(),
          allowDuplicate,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Mail gönderilemedi.");

      if (json.data) setData(json.data);
      if (typeof json.sentToday === "number") setSentToday(json.sentToday);

      showToast("ok", json.message || "E-posta başarıyla gönderildi!");
      setCompany("");
      setContactName("");
      setEmail("");
      setCustomNote("");
      setAllowDuplicate(false);
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Gönderim hatası.");
    } finally {
      setSending(false);
    }
  };

  const handleSendBatch = async () => {
    if (!data || !selectedTemplate || validBatchRows.length === 0) return;

    const remaining = Math.max(0, data.settings.dailyLimit - sentToday);
    if (remaining === 0) {
      showToast(
        "err",
        `Bugünkü günlük limit doldu (${sentToday}/${data.settings.dailyLimit}).`
      );
      return;
    }

    const queue = validBatchRows.slice(0, remaining);
    if (validBatchRows.length > remaining) {
      const ok = window.confirm(
        `Bugünkü kalan güvenli limitiniz ${remaining} mail. Listeden ilk ${remaining} firma gönderilecek, onaylıyor musunuz?`
      );
      if (!ok) return;
    }

    setBatchRunning(true);
    let okCount = 0;
    let failCount = 0;

    for (let i = 0; i < queue.length; i += 1) {
      const row = queue[i];
      setBatchProgress({
        done: i,
        total: queue.length,
        ok: okCount,
        failed: failCount,
        currentCompany: row.company,
      });

      const rowSubject = renderTemplateString(subjectDraft, {
        company: row.company,
        contactName: row.contactName,
        city: row.city,
        customNote: row.customNote,
      });
      const rowBody = renderTemplateString(bodyDraft, {
        company: row.company,
        contactName: row.contactName,
        city: row.city,
        customNote: row.customNote,
      });

      try {
        const res = await fetch("/api/admin/outreach/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            company: row.company,
            contactName: row.contactName,
            email: row.email,
            city: row.city,
            sectorId: selectedTemplate.id,
            sectorName: selectedTemplate.shortName,
            templateId: selectedTemplate.id,
            subject: rowSubject,
            bodyText: rowBody,
            customNote: row.customNote,
          }),
        });
        const json = await res.json();
        if (res.ok) {
          okCount += 1;
          if (json.data) setData(json.data);
          if (typeof json.sentToday === "number") setSentToday(json.sentToday);
        } else {
          failCount += 1;
        }
      } catch {
        failCount += 1;
      }

      // Natural human-like spacing between emails (1.8s)
      if (i < queue.length - 1) {
        await new Promise((r) => setTimeout(r, 1800));
      }
    }

    setBatchProgress({
      done: queue.length,
      total: queue.length,
      ok: okCount,
      failed: failCount,
      currentCompany: "Tamamlandı",
    });
    setBatchRunning(false);
    if (okCount > 0) {
      showToast(
        "ok",
        `Toplu gönderim bitti: ${okCount} başarılı${failCount > 0 ? `, ${failCount} başarısız` : ""}.`
      );
      if (failCount === 0) setBatchRaw("");
    } else {
      showToast("err", "Listeden hiçbir mail gönderilemedi.");
    }
  };

  const handleUpdateRecord = async (
    id: string,
    patch: { status?: OutreachStatus; notes?: string }
  ) => {
    setUpdatingRecordId(id);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ updateRecord: { id, ...patch } }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Kayıt güncellenemedi.");
      setData(json.data);
      setEditingNoteId(null);
      showToast("ok", "Firma durumu güncellendi.");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Güncelleme hatası.");
    } finally {
      setUpdatingRecordId(null);
    }
  };

  const handleDeleteRecord = async (record: OutreachRecord) => {
    if (!window.confirm(`${record.company} kaydını geçmişten silmek istiyor musunuz?`)) {
      return;
    }
    setUpdatingRecordId(record.id);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deleteRecordId: record.id }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Kayıt silinemedi.");
      setData(json.data);
      setSentToday(json.sentToday || 0);
      showToast("ok", "Kayıt silindi.");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Silme hatası.");
    } finally {
      setUpdatingRecordId(null);
    }
  };

  const openFollowUpModal = (record: OutreachRecord) => {
    const tpl = followUpTemplate;
    const rawSub = tpl?.subject || "Re: {{İlk Konu}}";
    const rawBody =
      tpl?.body ||
      "{{Hitap}},\n\nGeçen günlerde {{Firma Adı}} için kısa bir mail iletmiştim; yoğunlukta gözden kaçmış olabilir diye hatırlatmak istedim.\n\nhttps://www.beratsirma.com.tr/?utm_source=email&utm_medium=b2b&utm_campaign=ky_followup\n\nİyi çalışmalar dilerim,\nBerat Sırma\n0539 731 5397";

    setFollowUpModal({
      record,
      subject: renderTemplateString(rawSub, {
        company: record.company,
        contactName: record.contactName,
        city: record.city,
        originalSubject: record.subject,
      }),
      body: renderTemplateString(rawBody, {
        company: record.company,
        contactName: record.contactName,
        city: record.city,
        originalSubject: record.subject,
      }),
    });
  };

  const handleSendFollowUp = async () => {
    if (!followUpModal) return;
    setSendingFollowUp(true);
    try {
      const res = await fetch("/api/admin/outreach/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          followUpRecordId: followUpModal.record.id,
          company: followUpModal.record.company,
          contactName: followUpModal.record.contactName,
          email: followUpModal.record.email,
          city: followUpModal.record.city,
          subject: followUpModal.subject,
          bodyText: followUpModal.body,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Takip maili gönderilemedi.");
      if (json.data) setData(json.data);
      if (typeof json.sentToday === "number") setSentToday(json.sentToday);
      setFollowUpModal(null);
      showToast("ok", json.message || "Takip maili gönderildi!");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Takip hatası.");
    } finally {
      setSendingFollowUp(false);
    }
  };

  const handleSaveSettingsAndTemplates = async () => {
    if (!settingsDraft) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          settings: settingsDraft,
          templates: templatesDraft,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Ayarlar kaydedilemedi.");
      const saved = json.data as OutreachData;
      setData(saved);
      setSettingsDraft({ ...saved.settings });
      setTemplatesDraft(saved.templates.map((t) => ({ ...t })));
      if (json.fromAddress) setFromAddress(json.fromAddress);

      // Sync active composer draft if editing same template
      const updatedActive = saved.templates.find((t) => t.id === selectedTemplateId);
      if (updatedActive) {
        setSubjectDraft(updatedActive.subject);
        setBodyDraft(updatedActive.body);
      }

      showToast("ok", "Tüm şablonlar ve gönderim ayarları kaydedildi!");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Kayıt hatası.");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleResetTemplate = async (templateId: string) => {
    if (!window.confirm("Bu şablon ilk varsayılan metnine döndürülsün mü?")) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resetTemplateId: templateId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Sıfırlanamadı.");
      const saved = json.data as OutreachData;
      setData(saved);
      setTemplatesDraft(saved.templates.map((t) => ({ ...t })));
      const updatedActive = saved.templates.find((t) => t.id === selectedTemplateId);
      if (updatedActive) {
        setSubjectDraft(updatedActive.subject);
        setBodyDraft(updatedActive.body);
      }
      showToast("ok", "Şablon varsayılan haline sıfırlandı.");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Sıfırlama hatası.");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleExportCsv = () => {
    if (!data || data.records.length === 0) return;
    const headers = [
      "Firma",
      "Yetkili",
      "E-posta",
      "Şehir",
      "Sektör",
      "Durum",
      "İlk Gönderim",
      "Takip Gönderimi",
      "Konu",
      "Notlar",
    ];
    const esc = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const rows = data.records.map((r) =>
      [
        r.company,
        r.contactName,
        r.email,
        r.city,
        r.sectorName,
        OUTREACH_STATUS_META[r.status]?.label || r.status,
        formatDateTr(r.sentAt),
        r.followUpSentAt ? formatDateTr(r.followUpSentAt) : "",
        r.subject,
        r.notes,
      ]
        .map(esc)
        .join(";")
    );
    const csv = "\uFEFF" + [headers.map(esc).join(";"), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `beratsirma-b2b-mail-crm-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading || !data || !settingsDraft) {
    return (
      <div className="rounded-2xl bg-[#12151B] border border-white/10 p-10 flex items-center justify-center gap-3 text-sm text-[#9CA3AF]">
        <Loader2 className="w-5 h-5 animate-spin text-[#C49A52]" />
        <span>B2B Mail Marketing sistemi yükleniyor...</span>
      </div>
    );
  }

  const dailyPct = Math.min(
    100,
    Math.round((sentToday / Math.max(1, data.settings.dailyLimit)) * 100)
  );
  const editingTemplate =
    templatesDraft.find((t) => t.id === editingTemplateId) || templatesDraft[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#161A22] to-[#11141A] border border-[#C49A52]/30 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#DFBE82]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Kocaeli &amp; Yalova KOBİ · B2B Mail Marketing</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#F4F3EF]">
              Sektör Bazlı B2B Mail Gönderim &amp; Takip Merkezi
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
              <span>
                Gönderen: <span className="text-[#E5E7EB] font-mono">{fromAddress}</span>
              </span>
              <span>·</span>
              <span>
                Yanıtlar: <span className="text-[#DFBE82] font-mono">{data.settings.replyTo}</span>
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                  mailerProvider === "smtp"
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
                    : "bg-amber-500/15 text-amber-300 border-amber-500/35"
                }`}
              >
                Motor: {mailerLabel}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={loadData}
            className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.04] hover:border-[#C49A52]/50 text-xs text-[#C7CCD6] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Yenile</span>
          </button>
        </div>

        {!hasResendKey && (
          <div className="mt-4 rounded-xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2.5 text-xs text-amber-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              Yerel test modundasınız (`RESEND_API_KEY` yerel ortamda yok). Canlı Vercel sunucusunda mailler doğrudan Resend ile gerçek alıcılara gider.
            </span>
          </div>
        )}

        {data.settings.replyTo.trim().toLowerCase() !== fromEmail.trim().toLowerCase() && (
          <div className="mt-4 rounded-xl bg-amber-500/10 border border-amber-500/35 px-3.5 py-2.5 text-xs text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-300" />
              <span>
                <strong>Yanıt Adresi Uyarısı:</strong> Gönderen adres (<code>{fromEmail}</code>) ile yanıt adresi (<code>{data.settings.replyTo}</code>) farklı. En yüksek Gelen Kutusu oranı için ikisini eşitlemeniz önerilir.
              </span>
            </div>
            <button
              type="button"
              onClick={handleFixReplyToSameDomain}
              disabled={savingSettings}
              className="px-3 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-100 font-semibold cursor-pointer shrink-0"
            >
              {fromEmail} Yap
            </button>
          </div>
        )}
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-[#12151B] border border-white/10 p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#9CA3AF]">
            <span>Bugün Gönderilen</span>
            <Flame className="w-4 h-4 text-[#DFBE82]" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-semibold text-[#F4F3EF]">{sentToday}</span>
            <span className="text-xs text-[#8C94A3]">/ {data.settings.dailyLimit} güvenli limit</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                dailyPct >= 90
                  ? "bg-red-400"
                  : dailyPct >= 70
                    ? "bg-amber-400"
                    : "bg-[#C49A52]"
              }`}
              style={{ width: `${dailyPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-[#12151B] border border-white/10 p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#9CA3AF]">
            <span>Ulaşılan Firma</span>
            <Building2 className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-semibold text-[#F4F3EF]">{kpis.total}</div>
          <div className="text-[11px] text-[#8C94A3]">
            Kocaeli: <strong className="text-[#E5E7EB]">{kpis.kocaeliCount}</strong> · Yalova:{" "}
            <strong className="text-[#E5E7EB]">{kpis.yalovaCount}</strong>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubTab("history");
            setHistoryFilter("due");
          }}
          className="text-left rounded-2xl bg-[#12151B] border border-white/10 hover:border-amber-500/40 p-4 space-y-2 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#9CA3AF]">
            <span>Takip Zamanı</span>
            <BellRing
              className={`w-4 h-4 ${
                kpis.dueCount > 0 ? "text-amber-400" : "text-[#6B7280]"
              }`}
            />
          </div>
          <div className="text-2xl font-semibold text-amber-300">{kpis.dueCount}</div>
          <div className="text-[11px] text-[#8C94A3]">
            {data.settings.followUpDays}+ gün geçen firmalar →
          </div>
        </button>

        <div className="rounded-2xl bg-[#12151B] border border-white/10 p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#9CA3AF]">
            <span>Yanıt / Görüşme</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-semibold text-emerald-300">{kpis.positiveCount}</div>
          <div className="text-[11px] text-[#8C94A3]">
            {kpis.total > 0
              ? `%${((kpis.positiveCount / kpis.total) * 100).toFixed(1)} dönüşüm`
              : "İlk maillerle başlar"}
          </div>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab("compose")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
            subTab === "compose"
              ? "bg-[#C49A52] text-[#0A0C0F] border-[#C49A52] font-semibold"
              : "bg-[#12151B] text-[#C7CCD6] border-white/10 hover:border-white/25"
          }`}
        >
          <Send className="w-4 h-4" />
          <span>Mail Gönder</span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab("history")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
            subTab === "history"
              ? "bg-[#C49A52] text-[#0A0C0F] border-[#C49A52] font-semibold"
              : "bg-[#12151B] text-[#C7CCD6] border-white/10 hover:border-white/25"
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Gönderim Geçmişi &amp; Takip ({kpis.total})</span>
          {kpis.dueCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-[#0A0C0F]">
              {kpis.dueCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setSubTab("templates")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
            subTab === "templates"
              ? "bg-[#C49A52] text-[#0A0C0F] border-[#C49A52] font-semibold"
              : "bg-[#12151B] text-[#C7CCD6] border-white/10 hover:border-white/25"
          }`}
        >
          <Settings2 className="w-4 h-4" />
          <span>11 Şablon, Ayarlar &amp; Rehber</span>
        </button>
      </div>

      {/* ================= SUB-TAB 1: COMPOSE ================= */}
      {subTab === "compose" && (
        <div className="space-y-6">
          {/* Step 1: Sector Selector */}
          <div className="rounded-2xl bg-[#12151B] border border-white/10 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#F4F3EF]">
                  1. Hedef KOBİ Sektörünü Seçin (Kocaeli &amp; Yalova)
                </h3>
                <p className="text-xs text-[#8C94A3]">
                  Seçtiğiniz sektöre özel metin, referans markalarınız ve UTM takip linki otomatik yüklenir.
                </p>
              </div>
              <div className="inline-flex rounded-lg bg-[#0A0C0F] border border-white/10 p-0.5">
                {(["Kocaeli", "Yalova", "Kocaeli & Yalova"] as OutreachCity[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCity(c)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      city === c
                        ? "bg-[#C49A52] text-[#0A0C0F] font-semibold"
                        : "text-[#9CA3AF] hover:text-[#F4F3EF]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {primaryTemplates.map((tpl) => {
                const active = tpl.id === selectedTemplate?.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectSectorTemplate(tpl)}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer space-y-1 ${
                      active
                        ? "bg-[#C49A52]/15 border-[#C49A52] shadow-[0_0_24px_rgba(196,154,82,0.12)]"
                        : "bg-[#0B0E13] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold ${
                          active ? "text-[#DFBE82]" : "text-[#F4F3EF]"
                        }`}
                      >
                        {tpl.shortName}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.06] text-[#A7AEBA]">
                        {tpl.sectorTag}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9CA3AF] line-clamp-2 leading-relaxed">
                      {tpl.servicesSummary}
                    </p>
                  </button>
                );
              })}
            </div>

            {selectedTemplate && (
              <div className="rounded-xl bg-[#0A0C0F] border border-white/10 px-3.5 py-2.5 text-xs text-[#A7AEBA] flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  <strong className="text-[#DFBE82]">Bölge odağı:</strong>{" "}
                  {selectedTemplate.regionHint}
                </span>
                <span className="font-mono text-[11px] text-[#8C94A3]">
                  UTM: {selectedTemplate.utmCampaign}
                </span>
              </div>
            )}
          </div>

          {/* Step 2: Single vs Batch Recipient */}
          <div className="rounded-2xl bg-[#12151B] border border-white/10 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-[#F4F3EF]">
                2. Alıcı Firma Bilgileri
              </h3>
              <div className="inline-flex rounded-lg bg-[#0A0C0F] border border-white/10 p-0.5">
                <button
                  type="button"
                  onClick={() => setComposeMode("single")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                    composeMode === "single"
                      ? "bg-[#C49A52] text-[#0A0C0F] font-semibold"
                      : "text-[#9CA3AF] hover:text-[#F4F3EF]"
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Tekli Gönderim</span>
                </button>
                <button
                  type="button"
                  onClick={() => setComposeMode("batch")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                    composeMode === "batch"
                      ? "bg-[#C49A52] text-[#0A0C0F] font-semibold"
                      : "text-[#9CA3AF] hover:text-[#F4F3EF]"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Mini Liste (Toplu)</span>
                </button>
              </div>
            </div>

            {composeMode === "single" ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="block text-xs text-[#B4BAC6]">
                      Firma Adı <span className="text-[#C49A52]">*</span>
                    </label>
                    <input
                      className={INPUT_CLS}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Örn. Gebze Makine A.Ş."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs text-[#B4BAC6]">
                      Yetkili Adı <span className="text-[#6B7280]">(opsiyonel)</span>
                    </label>
                    <input
                      className={INPUT_CLS}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Örn. Ahmet Bey"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs text-[#B4BAC6]">
                      Alıcı E-posta <span className="text-[#C49A52]">*</span>
                    </label>
                    <input
                      type="email"
                      className={INPUT_CLS}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="info@firma.com.tr"
                    />
                  </div>
                </div>

                {singleIsDuplicate && (
                  <div className="rounded-xl bg-amber-500/10 border border-amber-500/35 px-3.5 py-2.5 text-xs text-amber-200 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        Bu e-posta adresine daha önce mail gönderilmiş! Takip maili için Geçmiş sekmesini kullanmanız önerilir.
                      </span>
                    </div>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer text-amber-100 font-medium">
                      <input
                        type="checkbox"
                        checked={allowDuplicate}
                        onChange={(e) => setAllowDuplicate(e.target.checked)}
                      />
                      <span>Yine de gönder</span>
                    </label>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs text-[#B4BAC6]">
                    <Sparkles className="w-3.5 h-3.5 text-[#DFBE82]" />
                    <span>
                      Özel Gözlem / &quot;Sniper&quot; Cümlesi{" "}
                      <span className="text-[#6B7280]">(opsiyonel — dönüş oranını 3x artırır)</span>
                    </span>
                  </label>
                  <input
                    className={INPUT_CLS}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="Örn. Instagram sayfanızdaki ürünler çok kaliteli ama düzenli Reels ve Google arama reklamı eksik görünüyor."
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="rounded-xl bg-[#0A0C0F] border border-white/10 p-3 text-xs text-[#A7AEBA] space-y-1">
                  <div className="font-medium text-[#E5E7EB]">
                    Her satıra 1 firma yazın (Excel&apos;den direkt kopyala-yapıştır çalışır):
                  </div>
                  <div className="font-mono text-[11px] text-[#DFBE82]">
                    Firma Adı ; Yetkili Adı ; info@firma.com ; Kocaeli
                  </div>
                  <div className="text-[11px] text-[#8C94A3]">
                    Kısa format da olur: <span className="font-mono">Firma Adı ; info@firma.com</span> (Şehir yukarıdaki seçili şehirden alınır; daha önce mail atılanlar otomatik elenir.)
                  </div>
                </div>

                <textarea
                  rows={6}
                  className={`${TEXTAREA_CLS} font-mono text-xs`}
                  value={batchRaw}
                  onChange={(e) => setBatchRaw(e.target.value)}
                  placeholder={`Körfez Metal A.Ş. ; Mehmet Bey ; info@korfezmetal.com.tr ; Kocaeli\nAltınova Tekne ; info@altinovatekne.com ; Yalova`}
                />

                {parsedBatch.length > 0 && (
                  <div className="rounded-xl bg-[#0A0C0F] border border-white/10 overflow-hidden">
                    <div className="px-3.5 py-2 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span>
                        Toplam satır: <strong>{parsedBatch.length}</strong> · Gönderime hazır:{" "}
                        <strong className="text-emerald-300">{validBatchRows.length}</strong> ·{" "}
                        Elenen:{" "}
                        <strong className="text-amber-300">
                          {parsedBatch.length - validBatchRows.length}
                        </strong>
                      </span>
                      <span className="text-[#8C94A3]">
                        Kalan günlük hak:{" "}
                        <strong className="text-[#DFBE82]">
                          {Math.max(0, data.settings.dailyLimit - sentToday)}
                        </strong>
                      </span>
                    </div>
                    <div className="max-h-48 overflow-y-auto divide-y divide-white/[0.06] text-xs">
                      {parsedBatch.map((r, i) => (
                        <div
                          key={`${r.email}-${i}`}
                          className="px-3.5 py-2 flex flex-wrap items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                r.valid ? "bg-emerald-400" : "bg-amber-400"
                              }`}
                            />
                            <span className="font-medium text-[#F4F3EF] truncate">
                              {r.company || "(İsimsiz)"}
                            </span>
                            {r.contactName && (
                              <span className="text-[#8C94A3]">· {r.contactName}</span>
                            )}
                            <span className="font-mono text-[#A7AEBA] truncate">
                              {r.email}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#9CA3AF]">
                              {r.city}
                            </span>
                          </div>
                          {r.reason ? (
                            <span className="text-[11px] text-amber-300">{r.reason}</span>
                          ) : (
                            <span className="text-[11px] text-emerald-300">Hazır</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {batchProgress && (
                  <div className="rounded-xl bg-[#C49A52]/10 border border-[#C49A52]/40 p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[#DFBE82] font-medium">
                        {batchRunning
                          ? `Gönderiliyor: ${batchProgress.currentCompany}...`
                          : "Toplu gönderim tamamlandı"}
                      </span>
                      <span className="font-mono text-[#F4F3EF]">
                        {batchProgress.done} / {batchProgress.total} (✓ {batchProgress.ok} · ✕{" "}
                        {batchProgress.failed})
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-[#C49A52] transition-all"
                        style={{
                          width: `${Math.round(
                            (batchProgress.done / Math.max(1, batchProgress.total)) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Step 3: Message Editor + Live Preview */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#12151B] border border-white/10 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#F4F3EF]">
                  3. Konu ve Mail İçeriği (Bu Gönderime Özel Düzenlenebilir)
                </h3>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs text-[#B4BAC6]">Konu Satırı</label>
                <input
                  className={INPUT_CLS}
                  value={subjectDraft}
                  onChange={(e) => setSubjectDraft(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs text-[#B4BAC6]">E-posta Metni</label>
                <textarea
                  rows={14}
                  className={`${TEXTAREA_CLS} leading-relaxed`}
                  value={bodyDraft}
                  onChange={(e) => setBodyDraft(e.target.value)}
                />
                <p className="text-[11px] text-[#7E8696]">
                  Değişkenler: <code className="text-[#DFBE82]">{"{{Hitap}}"}</code>,{" "}
                  <code className="text-[#DFBE82]">{"{{Firma Adı}}"}</code>,{" "}
                  <code className="text-[#DFBE82]">{"{{Şehir}}"}</code>,{" "}
                  <code className="text-[#DFBE82]">{"{{Özel Not}}"}</code>
                </p>
              </div>
            </div>

            {/* Live Preview */}
            <div className="rounded-2xl bg-[#12151B] border border-white/10 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F3EF]">
                    <Eye className="w-4 h-4 text-[#DFBE82]" />
                    <span>Canlı E-posta Önizlemesi</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
                    Saf Düz Metin
                  </span>
                </div>

                <div className="rounded-xl bg-[#FAFAF8] text-[#1F2937] p-4 sm:p-5 space-y-3 border border-white/10 shadow-inner">
                  <div className="border-b border-gray-200 pb-2.5 space-y-1 text-xs text-gray-500">
                    <div>
                      <strong className="text-gray-700">Kimden:</strong> {fromAddress}
                    </div>
                    <div>
                      <strong className="text-gray-700">Kime:</strong>{" "}
                      {composeMode === "single"
                        ? email.trim() || `${testEmail.trim() || "alici@firma.com.tr"} (test)`
                        : `${validBatchRows.length} seçili firma (kişiselleştirilmiş)`}
                    </div>
                    {data.settings.replyTo.trim().toLowerCase() !==
                      fromEmail.trim().toLowerCase() && (
                      <div>
                        <strong className="text-gray-700">Yanıt Adresi:</strong>{" "}
                        {data.settings.replyTo}
                      </div>
                    )}
                    <div className="pt-1 text-sm font-semibold text-gray-900">
                      {renderedSubject}
                    </div>
                  </div>

                  <div className="text-[13.5px] leading-[1.65] text-gray-800 whitespace-pre-wrap max-h-[340px] overflow-y-auto pr-1">
                    {renderedBody}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="email"
                    value={testEmail}
                    onChange={(e) => setTestEmail(e.target.value)}
                    placeholder="Test adresi (Gmail veya Hotmail)"
                    className="flex-1 min-w-[190px] rounded-full bg-[#0A0C0F] border border-white/12 px-3.5 py-2 text-xs text-[#F4F3EF] placeholder:text-[#5F6775] focus:outline-none focus:border-[#C49A52]"
                  />
                  <button
                    type="button"
                    onClick={handleSendTest}
                    disabled={sendingTest || sending || batchRunning}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#C49A52] text-xs font-medium text-[#E5E7EB] disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    {sendingTest ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Mail className="w-3.5 h-3.5" />
                    )}
                    <span>Test Maili At</span>
                  </button>
                </div>

                <div className="flex justify-end">
                {composeMode === "single" ? (
                  <button
                    type="button"
                    onClick={handleSendSingle}
                    disabled={sending || sendingTest}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs sm:text-sm hover:bg-[#DFBE82] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {sending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>Firmaya Gönder</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSendBatch}
                    disabled={batchRunning || validBatchRows.length === 0}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs sm:text-sm hover:bg-[#DFBE82] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {batchRunning ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>
                      {validBatchRows.length} Firmaya Güvenli Aralıkla Gönder
                    </span>
                  </button>
                )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 2: HISTORY & FOLLOW-UP CRM ================= */}
      {subTab === "history" && (
        <div className="rounded-2xl bg-[#12151B] border border-white/10 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-[#F4F3EF]">
                Gönderim Geçmişi &amp; Takip CRM&apos;i
              </h3>
              <p className="text-xs text-[#8C94A3]">
                {data.settings.followUpDays} gün geçip yanıt gelmeyen firmalarda otomatik takip rozeti yanar.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={data.records.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#C49A52] text-xs text-[#E5E7EB] disabled:opacity-40 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Excel (CSV) İndir</span>
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all", label: `Tümü (${data.records.length})` },
                { id: "due", label: `🔔 Takip Zamanı (${kpis.dueCount})` },
                { id: "sent", label: "Gönderildi" },
                { id: "followup_sent", label: "Takip Atıldı" },
                { id: "replied", label: "Yanıt Geldi" },
                { id: "meeting", label: "Görüşme" },
                { id: "won", label: "Müşteri Oldu" },
                { id: "not_interested", label: "İlgilenmiyor" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setHistoryFilter(f.id)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                  historyFilter === f.id
                    ? "bg-[#C49A52]/20 border-[#C49A52] text-[#DFBE82] font-medium"
                    : "bg-[#0A0C0F] border-white/10 text-[#9CA3AF] hover:text-[#F4F3EF]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search + City + Sector Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className={`${INPUT_CLS} pl-9`}
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                placeholder="Firma, yetkili veya e-posta ara..."
              />
            </div>
            <select
              className={INPUT_CLS}
              value={historyCityFilter}
              onChange={(e) =>
                setHistoryCityFilter(e.target.value as "Tümü" | OutreachCity)
              }
            >
              <option value="Tümü">Tüm Şehirler</option>
              <option value="Kocaeli">Kocaeli</option>
              <option value="Yalova">Yalova</option>
              <option value="Kocaeli & Yalova">Kocaeli &amp; Yalova</option>
            </select>
            <select
              className={INPUT_CLS}
              value={historySectorFilter}
              onChange={(e) => setHistorySectorFilter(e.target.value)}
            >
              <option value="Tümü">Tüm Sektörler</option>
              {primaryTemplates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.shortName}
                </option>
              ))}
            </select>
          </div>

          {/* Records List */}
          {filteredHistory.length === 0 ? (
            <div className="rounded-xl bg-[#0A0C0F] border border-white/10 p-10 text-center space-y-2">
              <FileSpreadsheet className="w-7 h-7 text-[#5F6775] mx-auto" />
              <div className="text-sm text-[#C7CCD6]">
                {data.records.length === 0
                  ? "Henüz gönderilmiş B2B mail kaydı yok."
                  : "Bu filtreye uygun firma kaydı bulunamadı."}
              </div>
              {data.records.length === 0 && (
                <p className="text-xs text-[#7E8696]">
                  İlk mailinizi &quot;Mail Gönder&quot; sekmesinden attığınızda tüm takip geçmişi burada otomatik oluşacak.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredHistory.map((rec) => {
                const age = daysSince(rec.sentAt);
                const isDue =
                  rec.status === "sent" &&
                  !rec.followUpSentAt &&
                  age >= data.settings.followUpDays;
                const statusMeta = OUTREACH_STATUS_META[rec.status];

                return (
                  <div
                    key={rec.id}
                    className={`rounded-xl bg-[#0B0E13] border p-4 space-y-3 ${
                      isDue ? "border-amber-500/45" : "border-white/10"
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-[#F4F3EF]">
                            {rec.company}
                          </span>
                          {rec.contactName && (
                            <span className="text-xs text-[#9CA3AF]">
                              · {rec.contactName}
                            </span>
                          )}
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.06] text-[#C7CCD6]">
                            {rec.city}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#C49A52]/15 text-[#DFBE82]">
                            {rec.sectorName}
                          </span>
                          {isDue && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                              <BellRing className="w-3 h-3" />
                              Takip Zamanı ({age} gün)
                            </span>
                          )}
                        </div>

                        <div className="text-xs text-[#9CA3AF] flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-mono text-[#D1D5DB]">{rec.email}</span>
                          <span>
                            İlk mail: {formatDateTr(rec.sentAt)} ({age === 0 ? "Bugün" : `${age} gün önce`})
                          </span>
                          {rec.followUpSentAt && (
                            <span className="text-indigo-300">
                              Takip: {formatDateTr(rec.followUpSentAt)}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#7E8696] truncate">
                          Konu: {rec.subject}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <select
                          value={rec.status}
                          disabled={updatingRecordId === rec.id}
                          onChange={(e) =>
                            handleUpdateRecord(rec.id, {
                              status: e.target.value as OutreachStatus,
                            })
                          }
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium bg-[#0A0C0F] cursor-pointer ${statusMeta.badgeClass}`}
                        >
                          {(Object.keys(OUTREACH_STATUS_META) as OutreachStatus[]).map(
                            (st) => (
                              <option
                                key={st}
                                value={st}
                                className="bg-[#12151B] text-[#F4F3EF]"
                              >
                                {OUTREACH_STATUS_META[st].label}
                              </option>
                            )
                          )}
                        </select>

                        {!rec.followUpSentAt &&
                          rec.status !== "won" &&
                          rec.status !== "not_interested" && (
                            <button
                              type="button"
                              onClick={() => openFollowUpModal(rec)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                isDue
                                  ? "bg-amber-400 text-[#0A0C0F] hover:bg-amber-300"
                                  : "bg-white/[0.06] text-[#E5E7EB] hover:border-[#C49A52] border border-white/12"
                              }`}
                            >
                              <Send className="w-3 h-3" />
                              <span>Takip Maili At</span>
                            </button>
                          )}

                        <button
                          type="button"
                          onClick={() => handleDeleteRecord(rec)}
                          disabled={updatingRecordId === rec.id}
                          className="p-1.5 rounded-lg border border-white/10 text-[#8C94A3] hover:text-red-300 hover:border-red-500/40 cursor-pointer"
                          title="Kaydı sil"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Inline Notes */}
                    {editingNoteId === rec.id ? (
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          className={`${INPUT_CLS} text-xs py-1.5`}
                          value={editingNoteText}
                          onChange={(e) => setEditingNoteText(e.target.value)}
                          placeholder="Görüşme notu, telefon, fiyat teklifi notu..."
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateRecord(rec.id, { notes: editingNoteText })
                          }
                          className="px-3 py-1.5 rounded-lg bg-[#C49A52] text-[#0A0C0F] text-xs font-semibold cursor-pointer"
                        >
                          Kaydet
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingNoteId(null)}
                          className="px-2.5 py-1.5 rounded-lg border border-white/10 text-xs text-[#9CA3AF] cursor-pointer"
                        >
                          İptal
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2 text-xs pt-1 border-t border-white/[0.05]">
                        <span className="text-[#8C94A3]">
                          {rec.notes ? (
                            <>
                              <strong className="text-[#C7CCD6]">Not:</strong> {rec.notes}
                            </>
                          ) : (
                            "Henüz görüşme notu yok."
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteId(rec.id);
                            setEditingNoteText(rec.notes || "");
                          }}
                          className="text-[11px] text-[#DFBE82] hover:underline cursor-pointer shrink-0"
                        >
                          {rec.notes ? "Notu düzenle" : "+ Not ekle"}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= SUB-TAB 3: TEMPLATES, SETTINGS & GUIDE ================= */}
      {subTab === "templates" && (
        <div className="space-y-6">
          {/* Warm-up & Sender Settings */}
          <div className="rounded-2xl bg-[#12151B] border border-white/10 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[#F4F3EF]">
                  Gönderim &amp; Domain Isınma (Warm-Up) Ayarları
                </h3>
                <p className="text-xs text-[#8C94A3]">
                  Yeni domaini spama düşürmeden haftalara göre günlük limiti kademeli yükseltin.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSaveSettingsAndTemplates}
                disabled={savingSettings}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs hover:bg-[#DFBE82] disabled:opacity-50 cursor-pointer"
              >
                {savingSettings ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>Ayarları ve Şablonları Kaydet</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="space-y-1.5">
                <label className="block text-xs text-[#B4BAC6]">Gönderen Adı</label>
                <input
                  className={INPUT_CLS}
                  value={settingsDraft.senderName}
                  onChange={(e) =>
                    setSettingsDraft((p) => (p ? { ...p, senderName: e.target.value } : p))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-[#B4BAC6]">
                  Yanıt (Reply-To) E-postası
                </label>
                <input
                  className={INPUT_CLS}
                  value={settingsDraft.replyTo}
                  onChange={(e) =>
                    setSettingsDraft((p) => (p ? { ...p, replyTo: e.target.value } : p))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-[#B4BAC6]">
                  Günlük Maksimum Limit (Max 95)
                </label>
                <input
                  type="number"
                  min={1}
                  max={95}
                  className={INPUT_CLS}
                  value={settingsDraft.dailyLimit}
                  onChange={(e) =>
                    setSettingsDraft((p) =>
                      p ? { ...p, dailyLimit: Number(e.target.value) || 20 } : p
                    )
                  }
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-[#B4BAC6]">
                  Takip Hatırlatma Günü
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  className={INPUT_CLS}
                  value={settingsDraft.followUpDays}
                  onChange={(e) =>
                    setSettingsDraft((p) =>
                      p ? { ...p, followUpDays: Number(e.target.value) || 3 } : p
                    )
                  }
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#8C94A3]">Hızlı ısınma önayarları:</span>
              {[
                { label: "1. Hafta (20/gün)", val: 20 },
                { label: "2. Hafta (40/gün)", val: 40 },
                { label: "3. Hafta+ (75/gün)", val: 75 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() =>
                    setSettingsDraft((p) => (p ? { ...p, dailyLimit: preset.val } : p))
                  }
                  className={`px-2.5 py-1 rounded-full border cursor-pointer ${
                    settingsDraft.dailyLimit === preset.val
                      ? "bg-[#C49A52]/20 border-[#C49A52] text-[#DFBE82]"
                      : "bg-[#0A0C0F] border-white/10 text-[#A7AEBA]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* 11 Template Editor */}
          <div className="rounded-2xl bg-[#12151B] border border-white/10 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#F4F3EF]">
                11 Sektör &amp; Takip Şablonunu Düzenle
              </h3>
              {editingTemplate && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetAllTemplates}
                    disabled={savingSettings}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/12 text-xs text-[#DFBE82] hover:border-[#C49A52] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Tümünü Temiz Varsayılana Güncelle</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResetTemplate(editingTemplate.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/12 text-xs text-[#A7AEBA] hover:text-amber-300 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Bu Şablonu Sıfırla</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {templatesDraft.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setEditingTemplateId(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                    t.id === editingTemplateId
                      ? "bg-[#C49A52]/20 border-[#C49A52] text-[#DFBE82] font-medium"
                      : "bg-[#0A0C0F] border-white/10 text-[#A7AEBA] hover:text-[#F4F3EF]"
                  }`}
                >
                  {t.shortName}
                </button>
              ))}
            </div>

            {editingTemplate && (
              <div className="space-y-3.5 pt-2 border-t border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs text-[#B4BAC6]">Şablon Başlığı</label>
                    <input
                      className={INPUT_CLS}
                      value={editingTemplate.name}
                      onChange={(e) =>
                        setTemplatesDraft((prev) =>
                          prev.map((t) =>
                            t.id === editingTemplate.id
                              ? { ...t, name: e.target.value }
                              : t
                          )
                        )
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs text-[#B4BAC6]">Bölge Notu</label>
                    <input
                      className={INPUT_CLS}
                      value={editingTemplate.regionHint}
                      onChange={(e) =>
                        setTemplatesDraft((prev) =>
                          prev.map((t) =>
                            t.id === editingTemplate.id
                              ? { ...t, regionHint: e.target.value }
                              : t
                          )
                        )
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs text-[#B4BAC6]">Varsayılan Konu Satırı</label>
                  <input
                    className={INPUT_CLS}
                    value={editingTemplate.subject}
                    onChange={(e) =>
                      setTemplatesDraft((prev) =>
                        prev.map((t) =>
                          t.id === editingTemplate.id
                            ? { ...t, subject: e.target.value }
                            : t
                        )
                      )
                    }
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs text-[#B4BAC6]">Varsayılan Mail Metni</label>
                  <textarea
                    rows={12}
                    className={`${TEXTAREA_CLS} leading-relaxed`}
                    value={editingTemplate.body}
                    onChange={(e) =>
                      setTemplatesDraft((prev) =>
                        prev.map((t) =>
                          t.id === editingTemplate.id
                            ? { ...t, body: e.target.value }
                            : t
                        )
                      )
                    }
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveSettingsAndTemplates}
                    disabled={savingSettings}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs hover:bg-[#DFBE82] disabled:opacity-50 cursor-pointer"
                  >
                    {savingSettings ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Check className="w-3.5 h-3.5" />
                    )}
                    <span>Şablon Değişikliklerini Kaydet</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Kocaeli & Yalova Lead Sourcing Cheat Sheet */}
          <div className="rounded-2xl bg-[#12151B] border border-white/10 p-5 space-y-3 text-xs text-[#C7CCD6]">
            <h3 className="text-sm font-semibold text-[#DFBE82]">
              Kocaeli &amp; Yalova Kaliteli Firma Bulma &amp; Spama Düşmeme Rehberi
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 rounded-xl bg-[#0A0C0F] border border-white/10 p-4">
                <div className="font-semibold text-[#F4F3EF]">
                  Nereden Kaliteli Firma Listesi Çıkarılır?
                </div>
                <ul className="space-y-1.5 text-[#A7AEBA] list-disc pl-4">
                  <li>
                    <strong className="text-[#E5E7EB]">Kocaeli OSB Rehberleri:</strong> Gebze OSB (GOSB), İMES OSB, Dilovası OSB, GEPOSB, Makine İhtisas OSB, Alikahya &amp; Arslanbey OSB katılımcı listeleri.
                  </li>
                  <li>
                    <strong className="text-[#E5E7EB]">Yalova Odak Noktaları:</strong> Altınova Tersaneler Bölgesi, küçük tekne / fiber yat üreticileri, Yalova Makine İhtisas OSB, Termal &amp; Çınarcık otel/restoranları.
                  </li>
                  <li>
                    <strong className="text-[#E5E7EB]">Google Haritalar:</strong> &quot;İzmit mobilya&quot;, &quot;Gebze CNC&quot;, &quot;Yalova diş kliniği&quot;, &quot;Başiskele inşaat&quot;, &quot;İzmit kafe&quot; aramalarında web sitesi zayıf veya sosyal medyası pasif işletmeler.
                  </li>
                  <li>
                    <strong className="text-[#E5E7EB]">Ticaret Odaları &amp; Fuarlar:</strong> KOTO, GTO, YTSO sektör rehberleri ve fuar katılımcı listeleri (pazarlama bütçesi hazır firmalar!).
                  </li>
                </ul>
              </div>

              <div className="space-y-2 rounded-xl bg-[#0A0C0F] border border-white/10 p-4">
                <div className="font-semibold text-[#F4F3EF]">
                  Gelen Kutusuna (Inbox) Düşmenin 5 Altın Kuralı
                </div>
                <ul className="space-y-1.5 text-[#A7AEBA] list-disc pl-4">
                  <li>
                    <strong className="text-[#E5E7EB]">İlk hafta günde 15–20 mail:</strong> Mesai saatlerinde (09:30–11:30 ve 14:00–16:30) gönderin; 2. hafta 35–40, 3. hafta 60–75&apos;e çıkın.
                  </li>
                  <li>
                    <strong className="text-[#E5E7EB]">Sniper gözlemi kullanın:</strong> Özellikle büyük firmalarda 1 satır özel gözlem yazmak dönüş oranını 3–5 kat artırır.
                  </li>
                  <li>
                    <strong className="text-[#E5E7EB]">3–4 gün sonra takip maili:</strong> Yanıt vermeyen firmalara Geçmiş sekmesinden tek tıkla 2. hatırlatmayı yollayın.
                  </li>
                  <li>
                    <strong className="text-[#E5E7EB]">Büyük harf &amp; spam kelimesi yok:</strong> &quot;ÜCRETSİZ!!&quot;, &quot;ŞOK FIRSAT&quot;, kocaman görsel banner ve çoklu link eklemeyin.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= FOLLOW-UP MODAL ================= */}
      {followUpModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-[#12151B] border border-white/15 p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[#F4F3EF]">
                  Takip Maili Gönder — {followUpModal.record.company}
                </h3>
                <p className="text-xs text-[#9CA3AF]">
                  Alıcı: <span className="font-mono text-[#DFBE82]">{followUpModal.record.email}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFollowUpModal(null)}
                className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#F4F3EF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-xs text-[#B4BAC6]">Konu</label>
                <input
                  className={INPUT_CLS}
                  value={followUpModal.subject}
                  onChange={(e) =>
                    setFollowUpModal((p) => (p ? { ...p, subject: e.target.value } : p))
                  }
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs text-[#B4BAC6]">Metin</label>
                <textarea
                  rows={10}
                  className={TEXTAREA_CLS}
                  value={followUpModal.body}
                  onChange={(e) =>
                    setFollowUpModal((p) => (p ? { ...p, body: e.target.value } : p))
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setFollowUpModal(null)}
                className="px-4 py-2 rounded-full border border-white/12 text-xs text-[#A7AEBA] hover:text-[#F4F3EF] cursor-pointer"
              >
                İptal
              </button>
              <button
                type="button"
                onClick={handleSendFollowUp}
                disabled={sendingFollowUp}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#C49A52] text-[#0A0C0F] font-semibold text-xs hover:bg-[#DFBE82] disabled:opacity-50 cursor-pointer"
              >
                {sendingFollowUp ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>Takip Mailini Gönder</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
