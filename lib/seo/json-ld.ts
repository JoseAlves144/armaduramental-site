import type { SiteConfig } from "@/lib/site/config";

/**
 * Construtores de dados estruturados Schema.org (doc 06 §2). Funções puras: testáveis e reaproveitadas pelas
 * páginas. A serialização segura para <script> fica em `serializeJsonLd`.
 */
export type JsonLd = Record<string, unknown>;

export function organizationJsonLd(site: Pick<SiteConfig, "name" | "url" | "description" | "social">): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organizacao`,
    name: site.name,
    url: site.url,
    description: site.description,
    logo: `${site.url}/icon.svg`,
    sameAs: [site.social.instagram, site.social.youtube].filter(Boolean),
  };
}

/**
 * WebSite sem SearchAction: a busca (/buscar) só existe na S6. Declarar uma busca que não existe gera erro no
 * Search Console.
 */
export function websiteJsonLd(site: Pick<SiteConfig, "name" | "url" | "locale">): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#site`,
    name: site.name,
    url: site.url,
    inLanguage: site.locale,
    publisher: { "@id": `${site.url}/#organizacao` },
  };
}

export interface BreadcrumbItem {
  label: string;
  /** Caminho relativo ("/blog"). O último item (página atual) pode ficar sem href. */
  href?: string;
}

export function breadcrumbJsonLd(siteUrl: string, items: BreadcrumbItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: new URL(item.href, siteUrl).toString() } : {}),
    })),
  };
}

/**
 * JSON dentro de <script> precisa escapar "<" para que um texto como "</script>" vindo do CMS não feche a tag
 * e injete HTML. Também escapa os separadores de linha Unicode, inválidos em JS antigo.
 */
const BACKSLASH = String.fromCharCode(92);
/** Caracteres que precisam de escape: "<" (fecharia a tag) e os separadores de linha U+2028/U+2029. */
const UNSAFE = new RegExp(`[<${String.fromCharCode(0x2028)}${String.fromCharCode(0x2029)}]`, "g");

export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(
    UNSAFE,
    (char) => `${BACKSLASH}u${char.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}
