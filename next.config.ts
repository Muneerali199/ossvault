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
      {
        source: "/:path*",
        has: [{ type: "host", value: "ossvault.info" }],
        destination: "https://ossvault.xyz/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ossvault.info" }],
        destination: "https://ossvault.xyz/:path*",
        permanent: true,
      },
      { source: "/github", destination: "/git", permanent: true },
      { source: "/git-github", destination: "/git", permanent: true },
      { source: "/computer-networking", destination: "/networking", permanent: true },
      { source: "/networking-roadmap", destination: "/networking", permanent: true },
      { source: "/ai-automation-roadmap", destination: "/ai-automation", permanent: true },
      { source: "/automation", destination: "/ai-automation", permanent: true },
      { source: "/aiml", destination: "/ai-ml", permanent: true },
      { source: "/ai-ml-roadmap", destination: "/ai-ml", permanent: true },
      { source: "/machine-learning", destination: "/ai-ml", permanent: true },
      { source: "/ai-agents-roadmap", destination: "/ai-agents", permanent: true },
      { source: "/agentic-ai", destination: "/ai-agents", permanent: true },
      { source: "/agents", destination: "/ai-agents", permanent: true },
    ];
  },
};

export default nextConfig;
