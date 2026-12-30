import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    turbopackFileSystemCacheForDev: false,
  },
  cacheComponents: true,
  // old product group addresses
  redirects: async () => [
    ["oncology-cancer-care", "oncology"],
    ["anti-infectives", "antibiotics"],
    ["womens-health-ivf", "womens-health"],
    ["critical-care-hematology", "hematology"],
    ["injectables-tablets", "general-medicines"],
  ].map(([from, to]) => ({ source: `/products/${from}`, destination: `/products/${to}`, permanent: true })),
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
