import { ImageResponse } from "next/og";

export const alt = "AKIELANCE — Beyond the Horizon.";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070A10",
          color: "#F4F4F1",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "0.26em",
            }}
          >
            AKIELANCE
          </span>
          <span
            style={{
              fontSize: 14,
              color: "#5EB8E8",
              letterSpacing: "0.2em",
            }}
          >
            INDEPENDENT TECHNOLOGY BRAND
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Beyond the Horizon.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#94A0B4",
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            Exploring ideas, engineering digital products, and building technology with purpose.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244,244,241,0.14)",
            paddingTop: 24,
            fontSize: 18,
            color: "#94A0B4",
          }}
        >
          <span>Independent Technology Company</span>
          <span style={{ color: "#5EB8E8" }}>akielance.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
