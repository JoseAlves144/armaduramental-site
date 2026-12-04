import type { Attribute } from "@/types/attribute";

/** Recursos do app Android (doc 05 §2, coleção AppFeature). Alimentam a Home, a página /aplicativo e o roadmap. */
export type AppFeatureStatus = "launched" | "building" | "planned";

export interface AppFeature {
  slug: string;
  name: string;
  description: string;
  attribute?: Attribute;
  status: AppFeatureStatus;
}

/** Estado de distribuição do app (página /aplicativo e botão de download). */
export interface AppAvailability {
  /** URL da Play Store; ausente até a publicação. */
  playStoreUrl?: string;
}

export interface AppRepository {
  listFeatures(): Promise<AppFeature[]>;
  availability(): Promise<AppAvailability>;
}

/** Destaques da Home: só recursos já existentes no app, na ordem cadastrada. */
export async function getHomeAppHighlights(repository: AppRepository, limit = 3): Promise<AppFeature[]> {
  return (await repository.listFeatures()).filter((feature) => feature.status === "launched").slice(0, limit);
}
