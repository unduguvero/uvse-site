import type { NextConfig } from "next";
import { resolve } from "node:path";
import site from "./content/site.json";

const publicHostname = new URL(site.domain).hostname.replaceAll(".", "\\.");
const legacySite = "https://undugupamoja.vercel.app";
const preservedPaths = [
  "/projects",
  "/projects/education-for-young-girls",
  "/projects/day-care-for-single-underage-mothers",
  "/projects/feeding-programs-for-children",
  "/impact",
  "/stories",
];

const config: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: resolve(__dirname, "../.."),
  async headers() {
    return [{
      source: "/:path*",
      missing: [{ type: "host", value: publicHostname }],
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
  async redirects() {
    return preservedPaths.map((source) => ({
      source,
      destination: `${legacySite}${source}`,
      permanent: false,
    }));
  },
};

export default config;
