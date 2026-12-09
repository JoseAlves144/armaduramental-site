import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Crest } from "@/components/brand/Crest";
import { canLink } from "@/lib/site/links";
import type { AppAvailability, AppFeature } from "../domain/app-feature";

/**
 * Seção do app na Home: texto + ilustração da tela de status (atributos), como no app real.
 * Regra da marca (04_App/PONTE-CONTEUDO-APP.md): demonstrar, não anunciar. Download só quando existir.
 */
const ILLUSTRATION_STATS = [
  { code: "FOR", value: 62 },
  { code: "FOC", value: 48 },
  { code: "INT", value: 74 },
  { code: "RES", value: 35 },
  { code: "ESP", value: 55 },
];

export function AppShowcase({
  titleId,
  features,
  availability,
}: {
  titleId: string;
  features: AppFeature[];
  availability: AppAvailability;
}) {
  return (
    <div className="grid items-center gap-12 md:grid-cols-2">
      <div>
        <Badge>Aplicativo</Badge>
        <h2 id={titleId} className="mt-4 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold">
          Sua disciplina, visível.
        </h2>
        <p className="mt-4 max-w-[52ch] text-ink-muted">
          O que o conteúdo ensina, o app transforma em prática diária: cada hábito vira uma missão, e cada missão
          cumprida fortalece um atributo.
        </p>
        <ul className="mt-7 grid gap-4">
          {features.map((feature) => (
            <li key={feature.slug} className="grid grid-cols-[18px_1fr] gap-3">
              <span aria-hidden className="mt-0.5 text-sm text-accent">
                ◆
              </span>
              <span className="text-ink-muted">
                <strong className="font-semibold text-ink">{feature.name}.</strong> {feature.description}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {availability.playStoreUrl ? (
            <Button href={availability.playStoreUrl} variant="secondary">
              Baixar no Google Play
            </Button>
          ) : (
            <Button variant="secondary" disabled>
              Google Play · em breve
            </Button>
          )}
          {canLink("/aplicativo") ? (
            <>
              <Button href="/aplicativo#lista">Entrar na lista</Button>
              <Button href="/aplicativo" variant="ghost">
                Conhecer o app →
              </Button>
            </>
          ) : null}
        </div>
      </div>

      <div
        role="img"
        aria-label="Ilustração da tela de status do app: brasão, nível e barras de atributos"
        className="mx-auto flex aspect-[9/19] w-[230px] flex-col gap-3 rounded-[36px] border border-line bg-gradient-to-b from-surface to-canvas-deep px-4 py-6"
      >
        <Crest className="mx-auto h-[76px] w-16 text-accent" />
        <p className="text-center text-xs font-semibold tracking-[0.08em] text-ink-muted">NÍVEL 7 · ESCUDEIRO</p>
        {ILLUSTRATION_STATS.map((stat) => (
          <div
            key={stat.code}
            className="grid grid-cols-[34px_1fr] items-center gap-2 text-[0.6875rem] font-semibold text-ink-muted"
          >
            {stat.code}
            <span className="h-1.5 overflow-hidden rounded-full bg-line/60">
              <span className="block h-full bg-gradient-to-r from-arcane to-gold" style={{ width: `${stat.value}%` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
