import type { NextConfig } from "next";

// The Express API. Browser requests to /api/* are proxied there by the rewrite below,
// so the browser only talks to the Next.js origin. This keeps the auth cookie first-party
// when the client and the server are deployed on different domains.
const serverUrl = process.env.SERVER_URL || "http://localhost:5000";

// Extra hostnames allowed to load dev assets (only needed behind a tunnel or cloud preview)
const allowedDevOrigins = process.env.ALLOWED_DEV_ORIGINS?.split(",") ?? [];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins,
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
        source: "/api/:path*",
        destination: `${serverUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
