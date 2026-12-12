import { ImageResponse } from "next/og";

export const alt = "GrowB. Dijital Büyüme Ajansı.";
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
          background: "#1A1A2E",
          color: "#F8F7F4",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, color: "#EFC07B" }}>GrowB</div>
        <div style={{ fontSize: 64, lineHeight: 1.05, maxWidth: 820 }}>
          Dijital Büyüme Ajansı
        </div>
        <div style={{ fontSize: 24, color: "#EFC07B" }}>growbdijital.com</div>
      </div>
    ),
    { ...size },
  );
}
