import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/prep/privacy",
        destination: "/prep/privacy/index.html",
      },
      {
        source: "/prep/account-deletion",
        destination: "/prep/account-deletion/index.html",
      },
      {
        source: "/dayaide",
        destination: "/dayaide/index.html",
      },
      {
        source: "/dayaide/privacy",
        destination: "/dayaide/privacy/index.html",
      },
      {
        source: "/dayaide/delete-account",
        destination: "/dayaide/delete-account/index.html",
      },
    ];
  },
};

export default nextConfig;