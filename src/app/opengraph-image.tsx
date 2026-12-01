import { ImageResponse } from "next/og";

export const alt = "Mohammad Raihan Rabbani — AI Engineer Portfolio";
export const size = { width: 1200, height: 630 };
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
          padding: "64px",
          backgroundColor: "#0E0E0C",
          color: "#F4F1EA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              backgroundColor: "#FF6A1F",
            }}
          />
          <span
            style={{
              fontSize: "22px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#FF6A1F",
              fontWeight: 700,
            }}
          >
            AI Engineer · Computer Vision · Data Systems
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Mohammad Raihan Rabbani
          </div>
          <div style={{ fontSize: "30px", color: "#A1A1AA" }}>
            YOLOv8 · Deep Learning · Data Engineering Pipelines · Universitas Jember
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272A",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#A1A1AA",
          }}
        >
          <span>github.com/rab781</span>
          <span style={{ color: "#F4F1EA", fontWeight: 600 }}>
            Open for AI Engineer Internship
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
