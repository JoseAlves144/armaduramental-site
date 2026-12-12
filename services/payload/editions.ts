import { cacheLife, cacheTag } from "next/cache";
import {
  sortEditions,
  type EditionNode,
  type EditionRepository,
  type NewsletterEdition,
  type NewsletterEditionSummary,
} from "@/features/newsletter/domain/edition";
import type * as Cms from "@/types/payload-types";
import { payloadClient } from "./client";

/** Arquivo da carta (S-45) sobre o Payload: leitura cacheada com a etiqueta "editions", refeita quando o painel salva. */
function toSummary(doc: Cms.NewsletterEdition): NewsletterEditionSummary {
  return { number: doc.number, slug: doc.slug, title: doc.title, sentAt: doc.sentAt, excerpt: doc.excerpt };
}

function toEdition(doc: Cms.NewsletterEdition): NewsletterEdition {
  return { ...toSummary(doc), body: doc.body as unknown as { root: EditionNode }, modifiedAt: doc.updatedAt };
}

async function publishedDocs(): Promise<Cms.NewsletterEdition[]> {
  "use cache";
  cacheTag("editions");
  cacheLife("max");
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "newsletter-editions",
    where: { _status: { equals: "published" } },
    sort: "-number",
    depth: 0,
    limit: 0,
    pagination: false,
    overrideAccess: false,
  });
  return result.docs;
}

export const payloadEditionRepository: EditionRepository = {
  async listEditions() {
    return sortEditions((await publishedDocs()).map(toSummary));
  },
  async getEdition(slug) {
    const doc = (await publishedDocs()).find((d) => d.slug === slug);
    return doc ? toEdition(doc) : null;
  },
};
