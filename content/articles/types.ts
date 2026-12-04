import type { ReferenceId } from "@/lib/references/verified";
import type { doc } from "@/lib/cms/lexical";

/** Artigo inicial (S-23), gravado no CMS por scripts/seed.ts. Depois disso, o painel é a fonte. */
export interface SeedArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  coverMotif: "curve" | "battery" | "year" | "shield" | "trigger";
  references: ReferenceId[];
  seo: { title: string; description: string };
  body: ReturnType<typeof doc>;
  faq: { question: string; answer: string }[];
}
