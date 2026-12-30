import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // Tailles préparées par scripts/images.mjs avant la construction.
    loader: "custom",
    loaderFile: "./lib/images.ts",
    deviceSizes: [640, 960, 1600],
    imageSizes: [256, 384],
  },
  redirects: async () => [
    { source: "/mission", destination: "/about", permanent: true },
    { source: "/linkedin", destination: "/media", permanent: true },
  ],
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
