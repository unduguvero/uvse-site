import type { MetadataRoute } from "next";
import site from "../content/site.json";
import { isPubliclyPublishable } from "../lib/publication";

export default function robots(): MetadataRoute.Robots {
  const publishable = isPubliclyPublishable();
  return {
    rules: publishable
      ? { userAgent: "*", allow: "/", disallow: "/api/" }
      : { userAgent: "*", disallow: "/" },
    ...(publishable ? { sitemap: `${site.domain}/sitemap.xml` } : {}),
  };
}
