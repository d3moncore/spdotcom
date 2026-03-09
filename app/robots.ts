import type { MetadataRoute } from "next";
import { profile } from "../src/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/"
    },
    sitemap: `${profile.domain}/sitemap.xml`,
    host: profile.domain
  };
}
