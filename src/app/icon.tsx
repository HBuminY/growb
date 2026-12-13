import { ImageResponse } from "next/og";

import {
  HONEYCOMB_FRONT_PATH,
  HONEYCOMB_SHADOW_PATH,
} from "@/components/growb-logo";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0C090D",
          borderRadius: 6,
          padding: 4,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-1 -1 122.9 102.64"
          width="24"
          height="20"
          fill="none"
        >
          <g transform="translate(-156.95305,-176.43279)">
            <path
              d={HONEYCOMB_SHADOW_PATH}
              fill="none"
              stroke="#e67333"
              strokeWidth="17"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={HONEYCOMB_FRONT_PATH}
              fill="none"
              stroke="#efc07b"
              strokeWidth="17"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    ),
    { ...size },
  );
}
