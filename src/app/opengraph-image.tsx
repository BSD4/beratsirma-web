import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Berat Sırma — Dijital Pazarlama, Sosyal Medya, Google Reklam & Tasarım";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TAGS = [
  "Sosyal Medya & Instagram Reklam",
  "Google Reklam & SEO",
  "Tanıtım Filmi & Ürün Çekimi",
  "Grafik Tasarım & Baskı",
  "Web Sitesi & E-Ticaret",
  "Rakip & Bütçe Analizi",
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 85% 18%, rgba(196,154,82,0.22), transparent 48%), linear-gradient(135deg, #0A0C0F 0%, #12161E 100%)",
          color: "#F4F3EF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
            <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em" }}>
              Berat Sırma
            </span>
            <span style={{ fontSize: 38, fontWeight: 700, color: "#C49A52" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(196,154,82,0.45)",
              background: "rgba(196,154,82,0.10)",
              color: "#DFBE82",
              fontSize: 18,
              letterSpacing: "0.08em",
            }}
          >
            WWW.BERATSIRMA.COM.TR
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#F4F3EF",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Firmanızın reklam, tasarım, video</span>
            <span style={{ color: "#DFBE82" }}>ve Google süreçlerini tek elden yönetiyorum.</span>
          </div>

          <div
            style={{
              fontSize: 24,
              lineHeight: 1.4,
              color: "#B4BCC9",
            }}
          >
            İşletmeniz için sosyal medya yönetimi, Instagram ve Google reklamları, SEO, ürün
            çekimi, tanıtım filmi, grafik tasarım ve web sitesi.
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {TAGS.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.14)",
                background: "rgba(255,255,255,0.04)",
                color: "#E5E7EB",
                fontSize: 18,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
