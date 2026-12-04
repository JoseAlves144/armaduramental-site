import { CircleAlert, CircleCheck, Info, TriangleAlert, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/ui/cn";

/**
 * Alerta. Erros usam role="alert" (anunciado na hora); o resto, role="status".
 * Cor nunca é o único sinal: cada tom tem ícone próprio.
 */
export type AlertTone = "info" | "success" | "warning" | "danger";

const tones: Record<AlertTone, { box: string; icon: LucideIcon; iconColor: string }> = {
  info: { box: "border-line bg-surface", icon: Info, iconColor: "text-ink-muted" },
  success: { box: "border-data/50 bg-data/8", icon: CircleCheck, iconColor: "text-data" },
  warning: { box: "border-accent/50 bg-accent/8", icon: TriangleAlert, iconColor: "text-accent" },
  danger: { box: "border-danger/55 bg-danger/8", icon: CircleAlert, iconColor: "text-danger" },
};

export function Alert({
  tone = "info",
  title,
  className,
  children,
}: {
  tone?: AlertTone;
  title?: string;
  className?: string;
  children: ReactNode;
}) {
  const { box, icon: Icon, iconColor } = tones[tone];
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn("flex gap-3 rounded-sm border px-4 py-3 text-[0.9375rem]", box, className)}
    >
      <Icon aria-hidden className={cn("mt-1 size-4 shrink-0", iconColor)} strokeWidth={1.75} />
      <div>
        {title ? <p className="font-semibold">{title}</p> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}
