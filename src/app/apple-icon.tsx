import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          background: "linear-gradient(145deg, #050816 0%, #0b122b 100%)",
          borderRadius: 40,
          border: "3px solid rgba(56, 189, 248, 0.35)",
        }}
      >
        <svg width="110" height="110" viewBox="0 0 64 64" fill="none">
          <path
            d="M16 18L29.2 47C29.8 48.3 30.8 49 32 49C33.2 49 34.2 48.3 34.8 47L48 18"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="17" r="4" fill="#22D3EE" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
