import { ImageResponse } from "next/og";
import { samerData } from "@/data/samer";

export const alt = `${samerData.name} — ${samerData.role}`;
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
          backgroundColor: "#FBFCFE",
          color: "#0F1D2E",
          padding: "64px",
          fontFamily: "sans-serif",
          borderTop: "14px solid #255D96",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #DCE6F1",
            paddingBottom: "24px",
            fontSize: "20px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#255D96",
          }}
        >
          <span>{`${samerData.role} · ${samerData.location}`}</span>
          <span>PORTFOLIO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "80px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#0F1D2E",
            }}
          >
            {samerData.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "34px",
              fontWeight: 600,
              color: "#255D96",
            }}
          >
            Building web products built to ship.
          </div>
          <div style={{ display: "flex", fontSize: "24px", color: "#506378", lineHeight: 1.4 }}>
            Next.js · React · TypeScript · Node.js · MySQL · MongoDB · Supabase · Firebase
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #DCE6F1",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#506378",
          }}
        >
          <span>{`${samerData.projects.length} Featured Production Projects`}</span>
          <span style={{ color: "#255D96", fontWeight: 600 }}>{samerData.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
