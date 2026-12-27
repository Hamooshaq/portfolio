import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  distDir: process.env.PORTFOLIO_BUILD_DIR || ".next",
  serverExternalPackages: ["@electric-sql/pglite", "pg", "sharp"],
  outputFileTracingExcludes: {
    "/*": [
      "./.checkpoints/**",
      "./.cms-test/**",
      "./node_modules/@electric-sql/pglite/**",
    ],
  },
  async rewrites() {
    return [
      { source: "/id", destination: "/" },
      { source: "/id/:path(full-stack|business|ai|services|resume|work)", destination: "/:path" },
      { source: "/id/work/:slug", destination: "/work/:slug" },
      { source: "/id/demos/:demo(archlink|crowd|deepfake|inventory|study)", destination: "/demos/:demo" },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  poweredByHeader: false,
};

export default nextConfig;
