import { cn } from "@/lib/utils";

const LOGO_TRANSLATE = "translate(-156.95305,-176.43279)";
const WORDMARK_MATRIX = "matrix(3.2934544,0,0,3.2934544,-666.69929,-893.20734)";

export const HONEYCOMB_SHADOW_PATH =
  "m 240.12595,269.5177 -18.90347,-13.57699 3.6309,-19.39749 22.53437,-5.82049 18.90351,13.577 -3.63091,19.39749 z m -41.43786,-7.7565 -18.90346,-13.57701 3.6309,-19.39749 22.53437,-5.82047 18.90349,13.57699 -3.6309,19.39749 z m 26.1653,-25.21798 -18.90349,-13.57699 3.6309,-19.39747 22.53439,-5.82049 18.9035,13.577 -3.6309,19.39748 z m -41.43786,-7.75652 -18.9035,-13.57698 3.6309,-19.39748 22.5344,-5.82048 18.90347,13.577 -3.6309,19.39747 z";

export const HONEYCOMB_FRONT_PATH =
  "m 244.12595,263.5177 -18.90347,-13.57699 3.6309,-19.39749 22.53437,-5.82049 18.90351,13.577 -3.63091,19.39749 z m -41.43786,-7.7565 -18.90346,-13.57701 3.6309,-19.39749 22.53437,-5.82047 18.90349,13.57699 -3.6309,19.39749 z m 26.1653,-25.21798 -18.90349,-13.57699 3.6309,-19.39747 22.53439,-5.82049 18.9035,13.577 -3.6309,19.39748 z m -41.43786,-7.75652 -18.9035,-13.57698 3.6309,-19.39748 22.5344,-5.82048 18.90347,13.577 -3.6309,19.39747 z";

/**
 * The 4 individual tilted hexagon cells from growb_logo.svg, ordered from
 * top-left to bottom-right so progress/tier indicators light up naturally.
 */
const HONEYCOMB_CELLS = [
  {
    // Top-left cell
    shadow:
      "m 183.41553,228.7867 -18.9035,-13.57698 3.6309,-19.39748 22.5344,-5.82048 18.90347,13.577 -3.6309,19.39747 z",
    front:
      "m 187.41553,222.7867 -18.9035,-13.57698 3.6309,-19.39748 22.5344,-5.82048 18.90347,13.577 -3.6309,19.39747 z",
  },
  {
    // Top-right cell
    shadow:
      "m 224.85339,236.54322 -18.90349,-13.57699 3.6309,-19.39747 22.53439,-5.82049 18.9035,13.577 -3.6309,19.39748 z",
    front:
      "m 228.85339,230.54322 -18.90349,-13.57699 3.6309,-19.39747 22.53439,-5.82049 18.9035,13.577 -3.6309,19.39748 z",
  },
  {
    // Bottom-left cell
    shadow:
      "m 198.68809,261.7612 -18.90346,-13.57701 3.6309,-19.39749 22.53437,-5.82047 18.90349,13.57699 -3.6309,19.39749 z",
    front:
      "m 202.68809,255.7612 -18.90346,-13.57701 3.6309,-19.39749 22.53437,-5.82047 18.90349,13.57699 -3.6309,19.39749 z",
  },
  {
    // Bottom-right cell
    shadow:
      "m 240.12595,269.5177 -18.90347,-13.57699 3.6309,-19.39749 22.53437,-5.82049 18.90351,13.577 -3.63091,19.39749 z",
    front:
      "m 244.12595,263.5177 -18.90347,-13.57699 3.6309,-19.39749 22.53437,-5.82049 18.90351,13.577 -3.63091,19.39749 z",
  },
] as const;

/**
 * Exact tilted 4-cell honeycomb mark extracted from public/brand/growb_logo.svg.
 */
export function GrowBMark({
  className,
  monochrome = false,
}: {
  className?: string;
  monochrome?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-1 -1 122.9 102.64"
      fill="none"
      aria-hidden="true"
      className={cn("h-8 w-auto shrink-0", className)}
    >
      <g transform={LOGO_TRANSLATE}>
        <path
          d={HONEYCOMB_SHADOW_PATH}
          fill="none"
          stroke={monochrome ? "currentColor" : "#e67333"}
          strokeWidth="15.1181"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={monochrome ? 0.35 : 1}
        />
        <path
          d={HONEYCOMB_FRONT_PATH}
          fill="none"
          stroke={monochrome ? "currentColor" : "#efc07b"}
          strokeWidth="15.1181"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * Exact GrowB logo lockup from public/brand/growb_logo.svg.
 * Keeps every vector path, stroke weight, and coordinate verbatim.
 */
export function GrowBLogo({
  tone = "dark",
  showSubline = true,
  className,
}: {
  tone?: "dark" | "light";
  showSubline?: boolean;
  className?: string;
}) {
  const inkFill = tone === "light" ? "#f4f3eb" : "#0c090d";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 389.72818 110.59662"
      role="img"
      aria-label="GrowB Dijital Büyüme Ajansı"
      className={cn("h-10 w-auto shrink-0 select-none sm:h-11", className)}
    >
      <g transform={LOGO_TRANSLATE}>
        {/* B */}
        <path
          fill={inkFill}
          stroke={inkFill}
          strokeWidth="5"
          strokeLinejoin="miter"
          d="m 501.95899,184.94995 v 66.11725 h 19.9712 c 2.85741,0 5.59357,-0.33529 8.2078,-1.00409 2.67505,-0.72954 5.04612,-1.82283 7.11317,-3.28192 2.1279,-1.51993 3.80049,-3.46634 5.01642,-5.83741 1.27674,-2.37106 1.91364,-5.22824 1.91364,-8.57205 0,-3.64777 -1.09329,-6.77873 -3.28192,-9.39297 -2.12788,-2.67507 -5.0168,-4.74252 -8.66457,-6.20166 -0.0679,-0.0283 -0.13452,-0.0569 -0.20277,-0.0847 2.72662,-1.43347 4.86066,-3.34942 6.40439,-5.75076 1.64154,-2.61423 2.46295,-5.7155 2.46295,-9.30245 0,-5.65408 -1.91472,-9.84857 -5.74486,-12.58437 -3.83017,-2.73584 -9.09013,-4.10491 -15.77774,-4.10491 z m 9.48357,9.21189 h 8.3909 c 3.40459,0 6.10899,0.75995 8.11527,2.27982 2.06708,1.51994 3.10081,3.92074 3.10081,7.20375 0,2.67504 -0.78972,5.01632 -2.37041,7.02258 -1.58072,1.94551 -4.10452,2.91775 -7.5699,2.91775 h -9.66667 z m 0,28.63379 h 9.39298 c 2.18868,0 4.31765,0.30556 6.38475,0.91352 2.06705,0.60796 3.76944,1.60995 5.10696,3.00828 1.33754,1.3983 2.0062,3.31302 2.0062,5.74487 0,3.3438 -1.24602,5.80613 -3.73868,7.38683 -2.49266,1.5807 -5.53237,2.37236 -9.11937,2.37236 h -10.03284 z"
        />
        {/* w */}
        <path
          fill={inkFill}
          stroke={inkFill}
          strokeWidth="1.51816"
          strokeLinejoin="miter"
          d="m 343.61562,335.54894 3.21395,7.44426 -0.52193,0.0275 2.96672,-7.47173 h 2.71949 l -5.24669,12.16903 -3.68093,-7.82884 -3.37876,7.82884 -5.27416,-12.16903 h 2.69202 l 3.4337,7.80136 -0.96144,-0.16482 2.49974,-5.76861 -0.87903,-1.86793 z"
          transform={WORDMARK_MATRIX}
        />
        {/* o */}
        <path
          fill={inkFill}
          stroke={inkFill}
          strokeWidth="1.51816"
          strokeLinejoin="miter"
          d="m 326.80414,335.08176 c -1.24529,0 -2.35336,0.26595 -3.32395,0.79703 -0.97059,0.53108 -1.73022,1.26322 -2.27961,2.19719 -0.5494,0.91565 -0.82432,1.95021 -0.82432,3.10393 0,1.24529 0.27492,2.33542 0.82432,3.26939 0.5677,0.91565 1.32733,1.6203 2.27961,2.11475 0.97059,0.49445 2.06072,0.74188 3.26939,0.74188 1.28191,0 2.38939,-0.26537 3.32335,-0.79644 0.95228,-0.54939 1.69398,-1.28212 2.22506,-2.19778 0.53108,-0.93396 0.79704,-1.97807 0.79704,-3.1318 0,-1.15372 -0.26596,-2.18828 -0.79704,-3.10393 -0.51276,-0.93397 -1.2449,-1.66611 -2.19718,-2.19719 -0.93397,-0.53108 -2.03307,-0.79703 -3.29667,-0.79703 z m -0.0824,2.28021 c 1.04385,0 1.89552,0.37533 2.55478,1.12616 0.67759,0.73253 1.01646,1.63918 1.01646,2.71965 0,1.08047 -0.33887,1.98713 -1.01646,2.71965 -0.65926,0.73252 -1.51093,1.09829 -2.55478,1.09829 -0.65927,0 -1.26351,-0.16436 -1.8129,-0.49399 -0.53107,-0.34796 -0.95243,-0.80577 -1.26375,-1.37347 -0.31132,-0.58602 -0.46672,-1.23627 -0.46672,-1.95048 0,-0.69589 0.1554,-1.33718 0.46672,-1.9232 0.31132,-0.58602 0.73268,-1.0528 1.26375,-1.40075 0.53108,-0.34794 1.13531,-0.52186 1.8129,-0.52186 z"
          transform={WORDMARK_MATRIX}
        />
        {/* r */}
        <path
          fill={inkFill}
          stroke={inkFill}
          strokeWidth="1.51816"
          strokeLinejoin="miter"
          d="m 313.86604,335.54891 0.2747,3.29635 -0.10988,-0.43952 q 0.46698,-1.04384 1.29107,-1.78552 0.85156,-0.74168 1.75805,-1.12625 0.93397,-0.41205 1.56577,-0.41205 l -0.13735,2.74696 q -1.29107,-0.0824 -2.27997,0.49446 -0.96144,0.57686 -1.51083,1.53829 -0.54939,0.96144 -0.54939,2.06022 v 5.10935 h -2.77443 v -11.48229 z"
          transform={WORDMARK_MATRIX}
        />
        {/* G */}
        <path
          fill={inkFill}
          stroke={inkFill}
          strokeWidth="1.51816"
          strokeLinejoin="miter"
          d="m 307.05357,345.27314 q -0.41204,0.35711 -1.15372,0.71421 -0.74168,0.35711 -1.67565,0.65927 -0.90649,0.2747 -1.86793,0.43952 -0.96143,0.16482 -1.81299,0.16482 -3.18648,0 -5.52139,-1.26361 -2.33492,-1.29107 -3.62599,-3.48864 -1.2636,-2.19756 -1.2636,-4.99946 0,-2.55468 0.79662,-4.53249 0.82409,-1.97781 2.25251,-3.32382 1.42841,-1.34601 3.24141,-2.03275 1.84046,-0.71421 3.90068,-0.71421 1.78553,0 3.29635,0.41205 1.51083,0.41204 2.63708,1.04384 l -0.96143,2.66455 q -0.54939,-0.32963 -1.37348,-0.60433 -0.79662,-0.30217 -1.67565,-0.46698 -0.85155,-0.16482 -1.56576,-0.16482 -2.30745,0 -4.01057,0.9065 -1.70311,0.90649 -2.63708,2.58214 -0.93396,1.67564 -0.93396,3.98309 0,2.11516 0.93396,3.73587 0.96144,1.59323 2.63708,2.49973 1.70312,0.9065 3.92816,0.9065 0.9889,0 1.92287,-0.19229 0.96144,-0.19229 1.62071,-0.57686 v -3.68093 h -3.87322 v -2.77443 h 6.78499 z"
          transform={WORDMARK_MATRIX}
        />
      </g>
      <g transform={LOGO_TRANSLATE}>
        {showSubline ? (
          <text
            x="297.31216"
            y="281.9223"
            fill={inkFill}
            stroke={inkFill}
            strokeWidth="1"
            style={{
              fontFamily: "var(--font-brand-subline), 'Syne', sans-serif",
              fontSize: "23.0354px",
              fontWeight: 400,
            }}
          >
            Dijital Büyüme Ajansı
          </text>
        ) : null}
        {/* Autumn leaf offset honeycomb shadow */}
        <path
          d={HONEYCOMB_SHADOW_PATH}
          fill="none"
          stroke="#e67333"
          strokeWidth="15.1181"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sunlit clay front honeycomb */}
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
  );
}

/**
 * 4-cell tilted honeycomb progress/tier indicator built directly from the
 * exact cells of growb_logo.svg. Lights up 1..4 cells in sunlit clay + autumn leaf.
 */
export function HexStepProgress({
  filled,
  className,
}: {
  filled: 1 | 2 | 3 | 4;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-1 -1 122.9 102.64"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-auto shrink-0", className)}
    >
      <g transform={LOGO_TRANSLATE}>
        {/* Inactive cells as hairline outlines */}
        {HONEYCOMB_CELLS.map((cell, index) =>
          index >= filled ? (
            <path
              key={`inactive-${index}`}
              d={cell.front}
              fill="none"
              stroke="rgb(12 9 13 / 0.16)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null,
        )}
        {/* Active cells: autumn leaf offset shadow first */}
        {HONEYCOMB_CELLS.map((cell, index) =>
          index < filled ? (
            <path
              key={`shadow-${index}`}
              d={cell.shadow}
              fill="none"
              stroke="#e67333"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null,
        )}
        {/* Active cells: sunlit clay front */}
        {HONEYCOMB_CELLS.map((cell, index) =>
          index < filled ? (
            <path
              key={`front-${index}`}
              d={cell.front}
              fill="none"
              stroke="#efc07b"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null,
        )}
      </g>
    </svg>
  );
}

/**
 * Tiny tilted hexagon echoing a single cell of the GrowB honeycomb.
 * Replaces generic circular status dots in eyebrow badges and headers.
 */
export function HexDot({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={cn("size-2.5 shrink-0 text-leaf", className)}
    >
      <polygon
        points="6,0.9 10.6,3.4 10.1,8.6 5.6,11.1 1.4,8.6 1.9,3.4"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Subtle architectural watermark rendered from the exact logo honeycomb paths.
 */
export function GrowBHoneycombWatermark({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-1 -1 122.9 102.64"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <g transform={LOGO_TRANSLATE}>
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
  );
}
