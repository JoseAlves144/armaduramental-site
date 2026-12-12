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

export interface ArticleJsonLdInput {
  url: string;
  title: string;
  description: string;
  imageUrl: string;
  publishedAt: string;
  modifiedAt: string;
  authorName: string;
  section: string;
  keywords: string[];
}

/** BlogPosting (doc 06 §2): autor, datas, imagem e editor (a organização). */
export function articleJsonLd(site: Pick<SiteConfig, "url">, input: ArticleJsonLdInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${input.url}#artigo`,
    mainEntityOfPage: input.url,
    headline: input.title,
    description: input.description,
    image: [input.imageUrl],
    datePublished: input.publishedAt,
    dateModified: input.modifiedAt,
    inLanguage: "pt-BR",
    articleSection: input.section,
    ...(input.keywords.length ? { keywords: input.keywords.join(", ") } : {}),
    author: { "@type": "Person", name: input.authorName },
    publisher: { "@id": `${site.url}/#organizacao` },
  };
}

/** FAQPage só quando o FAQ está visível na página (regra do Google, doc 06). */
export function faqJsonLd(items: { question: string; answer: string }[]): JsonLd | null {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export interface BookJsonLdInput {
  url: string;
  title: string;
  author: string;
  year: number;
  description: string;
  imageUrl?: string;
  brPublisher?: string;
  /** Nota pessoal 1–5. Sem nota, sem Review (o Google só aceita avaliação visível na página). */
  rating?: number;
  reviewBody?: string;
}

/** Book (doc 06 §2) com a resenha da marca quando há nota pessoal visível. */
export function bookJsonLd(site: Pick<SiteConfig, "url" | "name">, input: BookJsonLdInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${input.url}#livro`,
    url: input.url,
    name: input.title,
    author: { "@type": "Person", name: input.author },
    datePublished: String(input.year),
    description: input.description,
    ...(input.imageUrl ? { image: input.imageUrl } : {}),
    ...(input.brPublisher ? { publisher: { "@type": "Organization", name: input.brPublisher } } : {}),
    ...(input.rating
      ? {
          review: {
            "@type": "Review",
            reviewRating: { "@type": "Rating", ratingValue: input.rating, bestRating: 5, worstRating: 1 },
            author: { "@type": "Organization", "@id": `${site.url}/#organizacao`, name: site.name },
            ...(input.reviewBody ? { reviewBody: input.reviewBody } : {}),
          },
        }
      : {}),
  };
}

export interface MobileAppJsonLdInput {
  /** Página do app no site. */
  url: string;
  /** Página do app na Google Play. */
  installUrl: string;
}

/**
 * MobileApplication (doc 06 §2), só depois da publicação na Google Play. Sem preço nem nota: o Google só aceita
 * avaliação e oferta que estejam visíveis na página e sejam verdadeiras.
 */
export function mobileAppJsonLd(site: Pick<SiteConfig, "url" | "name">, input: MobileAppJsonLdInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": `${input.url}#app`,
    name: site.name,
    url: input.url,
    installUrl: input.installUrl,
    operatingSystem: "Android 8.0 ou mais recente",
    applicationCategory: "LifestyleApplication",
    inLanguage: "pt-BR",
    publisher: { "@id": `${site.url}/#organizacao` },
  };
}

export interface WebApplicationJsonLdInput {
  url: string;
  name: string;
  description: string;
}

/** Ferramenta gratuita do site (S6): WebApplication com oferta de preço zero, que é visível e verdadeira. */
export function webApplicationJsonLd(site: Pick<SiteConfig, "url">, input: WebApplicationJsonLdInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${input.url}#ferramenta`,
    name: input.name,
    url: input.url,
    description: input.description,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Qualquer navegador",
    inLanguage: "pt-BR",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    publisher: { "@id": `${site.url}/#organizacao` },
  };
}
