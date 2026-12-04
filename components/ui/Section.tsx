import type { ReactNode } from "react";
import { cn } from "@/lib/ui/cn";

/**
 * Faixa de página: respiro vertical do design system (96 px desktop / 64 px celular) + container de 1200 px.
 * Cada seção tem um título (h2) ligado por aria-labelledby, para leitores de tela navegarem por regiões.
 */
export function Section({
  id,
  labelledBy,
  tone = "canvas",
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: "canvas" | "deep";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "border-t border-line/50 py-16 md:py-24",
        tone === "deep" ? "bg-canvas-deep" : "bg-canvas",
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeader({
  id,
  title,
  description,
  action,
}: {
  id: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
      <div className="max-w-2xl">
        <h2 id={id} className="text-[clamp(1.625rem,3vw,2.25rem)] font-semibold">
          {title}
        </h2>
        {description ? <p className="mt-3 text-ink-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

/** Estado vazio: mensagem humana + próximo passo. Equivalente no app: AmEmptyState. */
export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-md border border-dashed border-line px-6 py-10 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      {children ? <div className="mx-auto mt-2 max-w-md text-ink-muted">{children}</div> : null}
    </div>
  );
}
