import type { MetadataRoute } from "next";
import { SITE, TEAM } from "./lib/siteContent";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE.url}/opengraph-image`,
        ...TEAM.filter((m) => m.photo).map((m) => `${SITE.url}${m.photo}`),
      ],
    },
  ];
}
