import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./lib/security/headers";
import { site } from "./lib/site/config";

const nextConfig: NextConfig = {
  // Cache Components + Partial Prefetching: páginas pré-renderizadas, dados cacheados por componente.
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: buildSecurityHeaders({
          isDev: process.env.NODE_ENV === "development",
          indexable: site.indexable,
        }),
      },
    ];
  },
};

export default nextConfig;
