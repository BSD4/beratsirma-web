import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0A0C0F 0%, #161B24 100%)",
          borderRadius: "36px",
          border: "4px solid #C49A52",
          color: "#F4F3EF",
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        <span>BS</span>
        <span style={{ color: "#C49A52" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
