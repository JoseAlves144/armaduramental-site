import type { ReactNode } from "react";
import { cn } from "@/lib/ui/cn";

/**
 * Etiqueta. Equivalente no app: AmChip.
 * - `tag`: categoria/atributo em caixa alta (ex.: "Hábitos · DIS +"), o mesmo sistema das artes do Instagram
 * - `status`: estado de um item (novo, em breve, premium); `accent` destaca com o dourado
 */
export type BadgeVariant = "tag" | "status" | "accent";

const variants: Record<BadgeVariant, string> = {
  tag: "border border-line text-ink-muted uppercase tracking-[0.08em] text-xs font-semibold",
  status: "bg-surface-hover text-ink-muted text-xs font-medium",
  accent: "border border-accent text-accent text-xs font-semibold",
};

export function Badge({
  variant = "tag",
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 leading-none whitespace-nowrap",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
