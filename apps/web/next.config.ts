import type { NextConfig } from "next";
import { resolve } from "node:path";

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
  outputFileTracingRoot: resolve(import.meta.dirname, "../.."),
  async redirects() {
    return preservedPaths.map((source) => ({
      source,
      destination: `${legacySite}${source}`,
      permanent: false,
    }));
  },
};

export default config;
