import { ImageResponse } from "next/og";

export const alt =
  "Vexvit — White-Label App Ecosystems & Custom Engineering";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 82% 24%, rgba(34, 211, 238, 0.22), transparent 44%), radial-gradient(circle at 75% 75%, rgba(37, 99, 235, 0.24), transparent 52%), #050816",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#ffffff",
              color: "#050816",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            V
          </div>
          <span
            style={{
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Vexvit
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 880 }}>
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "#60a5fa",
            }}
          >
            White-Label Suites & Custom Engineering
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
            }}
          >
            Launch digital platforms in days, not months.
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 26,
              color: "#cbd5e1",
              lineHeight: 1.4,
            }}
          >
            Food, Taxi, Quick Commerce, Pharmacy, Services, Hotels & Super Apps—plus custom Web, Mobile, AI & Cloud.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 32,
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <span>8+ Launch-Ready Suites</span>
          <span>•</span>
          <span>5–14 Days Store Ready</span>
          <span>•</span>
          <span>99.9% Cloud SLA</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
