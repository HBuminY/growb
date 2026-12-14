import type { NextConfig } from "next";

import { isIndexable } from "./src/config/indexing";

/**
 * Replaces Next's default list. Every user agent, including crawlers that do
 * not run JavaScript, receives the document title in the initial HTML.
 */
const htmlLimitedBots = /.*/;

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
  // mysql2 uses Node sockets. firebase-admin is already on Next's external list.
  serverExternalPackages: ["mysql2"],
  cacheComponents: true,
  partialPrefetching: true,
  htmlLimitedBots,
  experimental: {
    // Hostinger blocks the loopback socket Turbopack uses for loader child processes.
    // On Node.js 24.13.1 and newer, "workerThreads" is ignored and falls back to that socket.
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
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
