import type { MetadataRoute } from "next";
import { notes, profile } from "../src/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const writingEntries: MetadataRoute.Sitemap = notes.map((note) => ({
    url: `${profile.domain}/writing/${note.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7
  }));

  return [
    {
      url: profile.domain,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${profile.domain}/writing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8
    },
    ...writingEntries
  ];
}
