import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const privatePaths = ["/dashboard", "/admin", "/forgot-password", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Search engines and AI search/answer crawlers, allowed explicitly.
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "Google-Extended",
          "PerplexityBot",
          "ClaudeBot",
        ],
        allow: "/",
        disallow: privatePaths,
      },
      { userAgent: "*", allow: "/", disallow: privatePaths },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
