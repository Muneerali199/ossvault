import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: path.join(__dirname),
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/github", destination: "/git", permanent: true },
      { source: "/git-github", destination: "/git", permanent: true },
      { source: "/computer-networking", destination: "/networking", permanent: true },
      { source: "/networking-roadmap", destination: "/networking", permanent: true },
      { source: "/ai-automation-roadmap", destination: "/ai-automation", permanent: true },
      { source: "/automation", destination: "/ai-automation", permanent: true },
    ];
  },
};

export default nextConfig;
