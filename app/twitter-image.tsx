import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#F8F2E9",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          border: "28px solid #1C1C1D",
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 400,
            color: "#0D0D0C",
            letterSpacing: "-2px",
          }}
        >
          VIRTUAL VALLEY
        </div>
        <div style={{ fontSize: 32, color: "#B0460C", marginTop: 16 }}>
          Premium Digital Agency - India
        </div>
        <div style={{ fontSize: 22, color: "#44413D", marginTop: 12 }}>
          Website Development - Social Media Management - Digital Marketing
        </div>
        <div style={{ fontSize: 18, color: "#5C5955", marginTop: 24 }}>
          thevirtualvalley.com
        </div>
      </div>
    ),
    size,
  );
}
