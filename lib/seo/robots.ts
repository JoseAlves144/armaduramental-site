import type { MetadataRoute } from "next";
import type { SiteConfig } from "@/lib/site/config";

/** Áreas que nunca devem ser indexadas (doc 06 §2). */
export const PRIVATE_PATHS = ["/admin", "/api/", "/membros", "/buscar", "/design-system", "/previa/"] as const;

/**
 * Antes do lançamento (ou em preview) bloqueia tudo. Depois, libera o site e bloqueia só as áreas privadas.
 */
export function buildRobots(site: Pick<SiteConfig, "url" | "indexable">): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: [...PRIVATE_PATHS] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
