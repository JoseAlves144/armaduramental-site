import Link from "next/link";
import type { ComponentProps } from "react";
import { isLiveRoute } from "@/lib/site/routes";

/**
 * Link interno do site: o next/link com pré-carregamento só para rotas que já existem (ver lib/site/routes.ts).
 * Todos os componentes usam este no lugar do next/link.
 */
export function AppLink({ href, prefetch, ...props }: ComponentProps<typeof Link> & { href: string }) {
  return <Link href={href} prefetch={prefetch ?? (isLiveRoute(href) ? undefined : false)} {...props} />;
}
