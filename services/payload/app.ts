import { cacheLife, cacheTag } from "next/cache";
import {
  type AppFeature,
  type AppPageContent,
  type AppRepository,
  type AppScreen,
  resolveScreens,
} from "@/features/app-showcase/domain/app-feature";
import { builtInAppScreens } from "@/content/app";
import type * as Cms from "@/types/payload-types";
import { payloadClient } from "./client";

/**
 * Página do app sobre o Payload (S-36/S-37): coleção "Recursos do app" + global "Página do app". Leitura
 * cacheada com a etiqueta "app", refeita quando o painel salva.
 */

function toFeature(doc: Cms.AppFeature): AppFeature {
  return {
    slug: doc.slug,
    name: doc.name,
    description: doc.description,
    attribute: doc.attribute ?? undefined,
    status: doc.stage,
    homeHighlight: doc.homeHighlight ?? false,
  };
}

function toScreen(item: NonNullable<Cms.AppPage["screens"]>[number]): AppScreen | null {
  const media = item.image;
  if (typeof media !== "object" || !media?.url || !media.width || !media.height) return null;
  return { src: media.url, caption: item.caption, width: media.width, height: media.height };
}

async function publishedFeatures(): Promise<AppFeature[]> {
  "use cache";
  cacheTag("app");
  cacheLife("max");
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "app-features",
    where: { _status: { equals: "published" } },
    sort: ["order", "name"],
    depth: 0,
    limit: 0,
    pagination: false,
    overrideAccess: false,
  });
  return result.docs.map(toFeature);
}

async function pageContent(): Promise<AppPageContent> {
  "use cache";
  cacheTag("app");
  cacheLife("max");
  const payload = await payloadClient();
  const doc = await payload.findGlobal({ slug: "app-page", depth: 1, overrideAccess: false });
  const custom = (doc.screens ?? []).map(toScreen).filter((screen): screen is AppScreen => screen !== null);
  return {
    playStoreUrl: doc.playStoreUrl?.trim() || undefined,
    screens: resolveScreens(custom, builtInAppScreens),
    faq: (doc.faq ?? [])
      .map(({ question, answer }) => ({ question: question.trim(), answer: answer.trim() }))
      .filter((item) => item.question && item.answer),
  };
}

export const payloadAppRepository: AppRepository = {
  listFeatures: publishedFeatures,
  async availability() {
    const { playStoreUrl } = await pageContent();
    return playStoreUrl ? { playStoreUrl } : {};
  },
  page: pageContent,
};
