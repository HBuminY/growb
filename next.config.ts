import type { NextConfig } from "next";

import { isIndexable } from "./src/config/indexing";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 85],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const robots = isIndexable()
      ? []
      : [{ key: "X-Robots-Tag", value: "noindex, follow" }];

    return [
      {
        source: "/:path*",
        headers: [...securityHeaders, ...robots],
      },
    ];
  },
};

export default nextConfig;
