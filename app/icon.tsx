import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#060D1A",
        }}
      >
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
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
      </div>
    ),
    size
  );
}
