import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/github", destination: "/git", permanent: true },
      { source: "/git-github", destination: "/git", permanent: true },
    ];
  },
};

export default nextConfig;
