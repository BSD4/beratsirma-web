"use client";

import { useState, type ChangeEvent } from "react";
import { Loader2, Upload } from "lucide-react";

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  previewBg?: "dark" | "light";
}

export function ImageField({
  label,
  value,
  onChange,
  previewBg = "dark",
}: ImageFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErr("");

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Yükleme başarısız.");
      onChange(data.url);
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Yükleme hatası.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs text-[#A7AEBA]">{label}</label>
      <div className="flex items-center gap-2.5">
        <div
          className={`w-14 h-10 rounded-lg border border-white/15 overflow-hidden shrink-0 flex items-center justify-center ${
            previewBg === "light" ? "bg-white p-1" : "bg-[#080A0D]"
          }`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt=""
              className="w-full h-full object-contain"
            />
          ) : (
            <span className="text-[10px] text-[#6B7280]">Yok</span>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/services/... veya https://..."
          className="flex-1 min-w-0 rounded-lg bg-[#0A0C0F] border border-white/12 px-3 py-2 text-xs text-[#F4F3EF] focus:outline-none focus:border-[#C49A52]"
        />
        <label className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/15 hover:border-[#C49A52] text-xs text-[#DFBE82] cursor-pointer transition-colors">
          {uploading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Upload className="w-3.5 h-3.5" />
          )}
          <span>Yükle</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
        </label>
      </div>
      {err && <p className="text-[11px] text-red-400">{err}</p>}
    </div>
  );
}
