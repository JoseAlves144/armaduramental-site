import { Badge } from "@/components/ui/Badge";
import { attributeTag } from "@/types/attribute";
import { type AppFeature, type AppScreen, groupRoadmap } from "../domain/app-feature";

/** Imagens do painel passam pelo otimizador do site; as capturas que vêm com o site já estão no tamanho certo. */
function screenSrc(src: string, width = 480): string {
  return src.startsWith("/api/media/") ? `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75` : src;
}

/** Grade de recursos lançados (/aplicativo). */
export function AppFeatureGrid({ features }: { features: AppFeature[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <li key={feature.slug} className="rounded-lg border border-line bg-surface p-6">
          {feature.attribute ? <Badge>{attributeTag(feature.attribute)}</Badge> : null}
          <h3 className={feature.attribute ? "mt-4 text-lg font-semibold" : "text-lg font-semibold"}>{feature.name}</h3>
          <p className="mt-2 text-ink-muted">{feature.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** Roadmap em três colunas (Lançado · Em construção · Próximo), pela situação cadastrada no painel. */
export function AppRoadmap({ features }: { features: AppFeature[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {groupRoadmap(features).map((column) => (
        <section
          key={column.status}
          aria-labelledby={`roadmap-${column.status}`}
          className="rounded-lg border border-line p-6"
        >
          <h3 id={`roadmap-${column.status}`} className="flex items-baseline justify-between gap-3 font-semibold">
            {column.title}
            <span className="text-sm font-normal text-ink-muted">
              {column.features.length}
              <span className="sr-only"> {column.features.length === 1 ? "item" : "itens"}</span>
            </span>
          </h3>
          <ul className="mt-4 grid gap-3">
            {column.features.map((feature) => (
              <li key={feature.slug} className="grid grid-cols-[14px_1fr] gap-2.5 text-[0.9375rem]">
                <span aria-hidden className="text-accent">
                  {column.status === "launched" ? "◆" : "◇"}
                </span>
                <span>
                  <strong className="font-semibold">{feature.name}</strong>
                  {column.status === "launched" ? null : (
                    <span className="block text-ink-muted">{feature.description}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/**
 * Capturas de tela em faixa horizontal com encaixe (CSS scroll snap, sem JavaScript). A faixa recebe foco para
 * rolar pelo teclado; as imagens carregam só quando chegam perto da tela.
 */
export function AppScreens({ screens, labelledBy }: { screens: AppScreen[]; labelledBy: string }) {
  return (
    <div
      role="region"
      aria-labelledby={labelledBy}
      tabIndex={0}
      className="-mx-4 [scroll-snap-type:x_mandatory] overflow-x-auto px-4 pb-4 outline-offset-4"
    >
      <ul className="flex gap-5">
        {screens.map((screen) => (
          <li key={screen.src} className="w-[220px] shrink-0 [scroll-snap-align:start]">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element -- next/image pesaria no JS do site (ver BookCover) */}
              <img
                src={screenSrc(screen.src)}
                alt={screen.caption}
                width={screen.width}
                height={screen.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-[28px] border border-line"
              />
              <figcaption aria-hidden className="mt-3 text-center text-sm text-ink-muted">
                {screen.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Ilustração do topo da página: a primeira captura num "celular". */
export function AppHeroScreen({ screen }: { screen: AppScreen }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- ver AppScreens
    <img
      src={screenSrc(screen.src)}
      alt={`Tela do app: ${screen.caption}`}
      width={screen.width}
      height={screen.height}
      fetchPriority="high"
      className="mx-auto h-auto w-[min(260px,70vw)] rounded-[36px] border border-line shadow-2xl"
    />
  );
}
