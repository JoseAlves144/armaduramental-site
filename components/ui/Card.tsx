import { AppLink as Link } from "@/components/ui/AppLink";
import type { ReactNode } from "react";
import { cn } from "@/lib/ui/cn";

/**
 * Cartão. Equivalente no app: GlassCard / AmSelectableCard.
 *
 * Acessibilidade: o cartão inteiro é clicável, mas o único link é o do título (`CardTitle` com `href`), esticado
 * por cima do cartão com `::after`. Leitores de tela ouvem um link com o título, não um bloco de texto inteiro.
 */
export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md border border-line bg-surface",
        "duration-hover transition-colors ease-forge has-[a:hover]:bg-surface-hover",
        className,
      )}
    >
      {children}
    </article>
  );
}

export function CardMedia({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("relative overflow-hidden bg-canvas-deep", className)}>{children}</div>;
}

export function CardBody({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("flex flex-1 flex-col gap-2.5 p-5 sm:p-6", className)}>{children}</div>;
}

export function CardTitle({
  href,
  as: Heading = "h3",
  className,
  children,
}: {
  href?: string;
  as?: "h2" | "h3" | "h4";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Heading className={cn("text-xl font-semibold", className)}>
      {href ? (
        <Link
          href={href}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-accent"
        >
          {children}
        </Link>
      ) : (
        children
      )}
    </Heading>
  );
}

export function CardMeta({ children }: { children: ReactNode }) {
  return <p className="mt-auto text-sm text-ink-muted">{children}</p>;
}
