import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { PORTFOLIO_ENTRIES } from "@/lib/portfolio";

const STATIC_ROUTES = [
  "",
  "/services",
  "/pricing",
  "/portfolio",
  "/about",
  "/contact",
  "/quote",
  "/faq",
  "/terms",
  "/privacy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE.domain}${route}`,
    changeFrequency: route === "" || route === "/portfolio" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route === "/services" || route === "/pricing" || route === "/quote"
        ? 0.9
        : 0.7,
  }));

  const portfolioEntries: MetadataRoute.Sitemap = PORTFOLIO_ENTRIES.map(
    (entry) => ({
      url: `${SITE.domain}/portfolio/${entry.slug}`,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  return [...baseEntries, ...portfolioEntries];
}
