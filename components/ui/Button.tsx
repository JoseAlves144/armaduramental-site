import { AppLink as Link } from "@/components/ui/AppLink";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/ui/cn";

/**
 * Botão do design system. Equivalente no app: AmPrimaryButton.
 * Regra da marca: no máximo UM `primary` (dourado) por seção.
 *
 * Com `href` vira link (interno via next/link, externo via <a>); sem `href`, é <button>.
 */
export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-semibold transition-[background-color,color,filter,transform] duration-hover ease-forge active:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-110",
  secondary: "border border-line text-ink hover:bg-surface-hover",
  ghost: "text-ink-muted hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-12 px-6 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AsLink = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className">;
type AsButton = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className">;

export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

export function Button(props: AsLink | AsButton) {
  const { variant, size, className, children, ...rest } = props;
  const classes = buttonClasses({ variant, size, className });

  if (rest.href !== undefined) {
    const { href, ...anchor } = rest as AsLink;
    if (isExternalHref(href)) {
      return (
        <a href={href} className={classes} rel="noopener" {...anchor}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchor}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...button } = rest as AsButton;
  return (
    <button type={type} className={classes} {...button}>
      {children}
    </button>
  );
}
