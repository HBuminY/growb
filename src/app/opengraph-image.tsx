import { ImageResponse } from "next/og";

import {
  HONEYCOMB_FRONT_PATH,
  HONEYCOMB_SHADOW_PATH,
} from "@/components/growb-logo";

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
          background: "#0C090D",
          color: "#F4F3EB",
          padding: "72px",
          position: "relative",
        }}
      >
        {/* Top bar: exact honeycomb mark + GrowB */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="-1 -1 122.9 102.64"
            width="86"
            height="72"
            fill="none"
          >
            <g transform="translate(-156.95305,-176.43279)">
              <path
                d={HONEYCOMB_SHADOW_PATH}
                fill="none"
                stroke="#e67333"
                strokeWidth="15.1181"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={HONEYCOMB_FRONT_PATH}
                fill="none"
                stroke="#efc07b"
                strokeWidth="15.1181"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <div
              style={{
                fontSize: 44,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#F4F3EB",
              }}
            >
              GrowB
            </div>
            <div style={{ fontSize: 20, color: "#EFC07B" }}>
              Dijital Büyüme Ajansı
            </div>
          </div>
        </div>

        {/* Center motto */}
        <div
          style={{
            fontSize: 60,
            lineHeight: 1.08,
            maxWidth: 880,
            fontWeight: 600,
            color: "#F4F3EB",
          }}
        >
          İşinizi büyütecek gerçek çözüm sunan ajansınız.
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 243, 235, 0.16)",
            paddingTop: "24px",
            fontSize: 22,
            color: "#EFC07B",
          }}
        >
          <div>growbdijital.com</div>
          <div style={{ color: "#A8A79F" }}>Nevşehir &amp; Kapadokya</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
