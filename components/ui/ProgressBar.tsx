import { cn } from "@/lib/ui/cn";

/**
 * Barra de progresso: o movimento de assinatura da marca (preenche uma vez, sem loop).
 * Equivalente no app: AnimatedStatBar.
 *
 * Acessível como role="progressbar" com aria-valuenow (o leitor de tela lê "37%"). Com `decorative`, vira só
 * ornamento (aria-hidden), como a barra do hero, que é a assinatura visual dos carrosséis e não um dado.
 */
export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function ProgressBar({
  value,
  label,
  decorative = false,
  showLabel = false,
  animated = true,
  className,
}: {
  /** Entre 0 e 1. */
  value: number;
  /** Texto para leitores de tela e, se `showLabel`, visível abaixo da barra. Ignorado se `decorative`. */
  label?: string;
  decorative?: boolean;
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}) {
  const ratio = clampProgress(value);
  const percent = Math.round(ratio * 100);
  return (
    <div className={cn("w-full", className)}>
      <div
        {...(decorative
          ? { "aria-hidden": true }
          : {
              role: "progressbar",
              "aria-label": label,
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": percent,
            })}
        className="h-[3px] w-full overflow-hidden rounded-full bg-line/60"
      >
        <div
          className={cn(
            "h-full origin-left rounded-full bg-data ease-forge",
            animated && "animate-[forge-fill_1.6s_0.3s_both]",
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showLabel && label && !decorative ? <p className="mt-2.5 text-sm text-ink-muted">{label}</p> : null}
    </div>
  );
}
