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
          background: "linear-gradient(135deg, #3173B5 0%, #1B4775 100%)",
          borderRadius: "42px",
          color: "#FBFCFE",
          fontFamily: "sans-serif",
          fontSize: "84px",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          position: "relative",
        }}
      >
        <span>SR</span>
        <div
          style={{
            position: "absolute",
            top: "26px",
            right: "28px",
            width: "18px",
            height: "18px",
            borderRadius: "9999px",
            backgroundColor: "#93C5FD",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
