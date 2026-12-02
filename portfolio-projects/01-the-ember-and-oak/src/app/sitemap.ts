import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://the-ember-and-oak-demo.vercel.app",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
