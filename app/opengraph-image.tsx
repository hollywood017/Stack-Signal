import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const runtime = "edge";
export const alt = `${SITE.name} — websites that win you customers`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #060D1A 0%, #0A1628 60%, #0B1E3A 100%)",
          color: "#F5F4EF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 28 28" fill="none">
            <rect x="4" y="6" width="20" height="2.5" fill="#00C2FF" rx="0.5" />
            <rect x="4" y="12" width="14" height="2.5" fill="#00C2FF" opacity="0.7" rx="0.5" />
            <rect x="4" y="18" width="9" height="2.5" fill="#00C2FF" opacity="0.4" rx="0.5" />
            <path
              d="M20 8 Q26 10 26 16 Q26 22 20 24"
              stroke="#00C2FF"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: 2 }}>
            STACK&nbsp;<span style={{ color: "#00C2FF" }}>&amp;</span>&nbsp;SIGNAL
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1.02 }}>
            Your website should be
          </div>
          <div
            style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1.02, color: "#00C2FF" }}
          >
            your best salesperson.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 28, color: "rgba(245,244,239,0.7)" }}>
            Live in 10 days · Fixed pricing · Real builds
          </div>
          <div
            style={{
              display: "flex",
              background: "#FF4D00",
              padding: "14px 28px",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {SITE.domain}
          </div>
        </div>
      </div>
    ),
    size
  );
}
