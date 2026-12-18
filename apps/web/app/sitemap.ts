import type { MetadataRoute } from "next";
import communities from "../content/communities.json";
import capabilities from "../content/capabilities.json";
import site from "../content/site.json";
import { isPubliclyPublishable } from "../lib/publication";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPubliclyPublishable()) return [];
  const routes = ["", "/about", "/communities", "/how-it-works", "/capabilities", "/partners", "/demo", "/contact", "/download", "/download/admin", "/faq", "/privacy", "/terms"];
  return [
    ...routes.map((route) => ({ url: `${site.domain}${route}`, changeFrequency: "monthly" as const })),
    ...communities.map(({ slug }) => ({ url: `${site.domain}/communities/${slug}`, changeFrequency: "monthly" as const })),
    ...capabilities.map(({ slug }) => ({ url: `${site.domain}/capabilities/${slug}`, changeFrequency: "monthly" as const })),
  ];
}
