import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/config/site";

const searchAgents = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
];

const trainingAgents = ["GPTBot", "ClaudeBot", "Google-Extended"];

/**
 * Matches the robots.txt template in docs/SEO-conventions/10-seo-geo-roadmap-2027.md.
 * Training bots stay allowed unless ROBOTS_ALLOW_TRAINING=false.
 * That switch does not change search visibility. There is no /admin disallow:
 * that path does not exist, and a disallow is not a noindex.
 */
export default function robots(): MetadataRoute.Robots {
  const allowTraining = process.env.ROBOTS_ALLOW_TRAINING !== "false";

  return {
    rules: [
      { userAgent: searchAgents, allow: "/" },
      allowTraining
        ? { userAgent: trainingAgents, allow: "/" }
        : { userAgent: trainingAgents, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
