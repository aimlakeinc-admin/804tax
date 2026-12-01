import { ImageResponse } from "next/og";
import { business } from "@/config/business";

export const alt = `${business.brandName} — tax and accounting in Toronto`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          backgroundColor: "#006B3C",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 52, fontWeight: 700, lineHeight: 1.15 }}>
          {business.legalName}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 28,
            lineHeight: 1.4,
            color: "rgba(255,255,255,0.9)",
            maxWidth: 900,
          }}
        >
          {business.tagline} — Toronto, Scarborough, and the GTA
        </div>
      </div>
    ),
    { ...size },
  );
}