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
      {
        source: "/prep/join",
        destination: "/prep/join/index.html",
      },
      {
        source: "/prep/join/:code",
        destination: "/prep/join/index.html",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/prep/get",
        // Vercel sends this exactly as written. (Local `next start` decodes
        // %3D to "=", so check the Location header on the live site.)
        destination:
          "https://play.google.com/store/apps/details?id=in.arquentra.prep&referrer=utm_source%3Darena_share",
        statusCode: 302,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/.well-known/assetlinks.json",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;