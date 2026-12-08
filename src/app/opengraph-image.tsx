import { ImageResponse } from "next/og";
import { clinicConfig } from "@/config/clinic";

export const alt = `${clinicConfig.brandName} — ${clinicConfig.primaryTagline}`;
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
          background: "#234E3F",
          color: "#FAF8F0",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "22px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#C3A36B",
          }}
        >
          <span>Serving Since {clinicConfig.establishedYear}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#FFFFFF",
            }}
          >
            {clinicConfig.brandName}
          </div>
          <div
            style={{
              fontSize: "34px",
              lineHeight: 1.35,
              color: "#E6EDE3",
              maxWidth: "880px",
            }}
          >
            {clinicConfig.primaryTagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(195, 163, 107, 0.45)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#C3A36B",
          }}
        >
          <span>
            Panchakarma · Skin Care · Cosmetic Care · Hair &amp; Scalp Care
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
