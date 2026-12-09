import type { Attribute } from "@/types/attribute";

/** Recursos do app Android (doc 05 §2, coleção AppFeature). Alimentam a Home, a página /aplicativo e o roadmap. */
export type AppFeatureStatus = "launched" | "building" | "planned";

export interface AppFeature {
  slug: string;
  name: string;
  description: string;
  attribute?: Attribute;
  status: AppFeatureStatus;
  /** Marcado no painel para aparecer na Home (só vale para lançados). */
  homeHighlight?: boolean;
}

/** Estado de distribuição do app (página /aplicativo e botão de download). */
export interface AppAvailability {
  /** URL da Play Store; ausente até a publicação. */
  playStoreUrl?: string;
}

export interface AppScreen {
  src: string;
  /** Legenda curta; também é o texto alternativo da imagem. */
  caption: string;
  width: number;
  height: number;
}

export interface AppFaqItem {
  question: string;
  answer: string;
}

/** Conteúdo editável da página /aplicativo (global "Página do app"). */
export interface AppPageContent extends AppAvailability {
  screens: AppScreen[];
  faq: AppFaqItem[];
}

export interface AppRepository {
  listFeatures(): Promise<AppFeature[]>;
  availability(): Promise<AppAvailability>;
  page(): Promise<AppPageContent>;
}

/**
 * Destaques da Home: só recursos já existentes no app. Os marcados como destaque no painel vêm primeiro; sem
 * nenhum marcado, os primeiros lançados na ordem cadastrada.
 */
export async function getHomeAppHighlights(repository: AppRepository, limit = 3): Promise<AppFeature[]> {
  const launched = (await repository.listFeatures()).filter((feature) => feature.status === "launched");
  const highlighted = launched.filter((feature) => feature.homeHighlight);
  return (highlighted.length > 0 ? highlighted : launched).slice(0, limit);
}

export const ROADMAP_COLUMNS: readonly { status: AppFeatureStatus; title: string }[] = [
  { status: "launched", title: "Lançado" },
  { status: "building", title: "Em construção" },
  { status: "planned", title: "Próximo" },
];

/** Roadmap em três colunas, pela situação de cada recurso (colunas vazias somem). */
export function groupRoadmap(features: readonly AppFeature[]) {
  return ROADMAP_COLUMNS.map((column) => ({
    ...column,
    features: features.filter((feature) => feature.status === column.status),
  })).filter((column) => column.features.length > 0);
}

/** Capturas do painel quando houver; senão, as que vêm com o site. */
export function resolveScreens(custom: readonly AppScreen[], builtIn: readonly AppScreen[]): AppScreen[] {
  return [...(custom.length > 0 ? custom : builtIn)];
}
