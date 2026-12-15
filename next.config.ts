import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./lib/security/headers";
import { site } from "./lib/site/config";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Cache Components + Partial Prefetching: páginas pré-renderizadas, dados cacheados por componente.
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Materiais entregues por link assinado ficam fora de public/; a rota de download os lê do disco.
  outputFileTracingIncludes: { "/materiais/**": ["./content/materiais/**/*"] },
  // Site e painel do CMS têm layouts raiz separados: a 404 de endereços desconhecidos é global.
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    localPatterns: [{ pathname: "/api/media/file/**" }],
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Atalho curto para a bio e os stories (campanha do Mural do Plano, dez/2026).
  async redirects() {
    return [{ source: "/mural", destination: "/ferramentas/mural-do-plano", permanent: false }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: buildSecurityHeaders({ isDev, indexable: site.indexable, area: "site" }) },
      // O painel do Payload precisa de regras próprias de CSP (ver lib/security/headers.ts).
      { source: "/admin/:path*", headers: buildSecurityHeaders({ isDev, indexable: false, area: "admin" }) },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
