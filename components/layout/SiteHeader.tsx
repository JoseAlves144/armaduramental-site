import { Menu, X } from "lucide-react";
import { AppLink as Link } from "@/components/ui/AppLink";
import { Crest } from "@/components/brand/Crest";
import { Button } from "@/components/ui/Button";
import type { NavItem } from "@/lib/site/navigation";

/**
 * Cabeçalho fixo. No celular, o menu é um popover nativo do navegador: abre/fecha sem JavaScript, fecha com
 * Esc e prende o foco dentro dele. Os links do menu do celular são <a> comuns (recarregam a página), para o
 * menu nunca ficar aberto depois de navegar.
 */
export function SiteHeader({ siteName, nav, action }: { siteName: string; nav: NavItem[]; action: NavItem }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/50 bg-canvas/90 backdrop-blur-md print:hidden">
      <div className="container-page flex h-17 items-center gap-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-[0.9375rem] font-bold tracking-[0.04em] whitespace-nowrap uppercase"
        >
          <Crest className="h-7.5 w-6.5 shrink-0 text-accent" />
          {siteName}
        </Link>

        <nav aria-label="Principal" className="ml-auto hidden lg:block">
          <ul className="flex gap-6 text-[0.9375rem] text-ink-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="duration-hover transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Wrapper controla a visibilidade: "hidden" e o "inline-flex" do botão não podem dividir o mesmo elemento. */}
        <div className="ml-auto hidden sm:block lg:ml-0">
          <Button href={action.href}>{action.label}</Button>
        </div>

        <button
          type="button"
          popoverTarget="menu-celular"
          className="-mr-2 ml-auto inline-flex size-11 items-center justify-center rounded-sm text-ink hover:bg-surface-hover sm:ml-0 lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu aria-hidden className="size-6" strokeWidth={1.75} />
        </button>
      </div>

      <div id="menu-celular" popover="auto" className="mobile-menu lg:hidden" aria-label="Menu">
        <div className="container-page flex h-17 items-center justify-between">
          <span className="flex items-center gap-2.5 font-display text-[0.9375rem] font-bold tracking-[0.04em] uppercase">
            <Crest className="h-7.5 w-6.5 text-accent" />
            {siteName}
          </span>
          <button
            type="button"
            popoverTarget="menu-celular"
            popoverTargetAction="hide"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-sm hover:bg-surface-hover"
            aria-label="Fechar menu"
          >
            <X aria-hidden className="size-6" strokeWidth={1.75} />
          </button>
        </div>
        <nav aria-label="Principal no celular" className="container-page pt-6">
          <ul className="divide-y divide-line/60">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="block py-4 font-display text-2xl font-semibold">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={action.href}
            className="mt-8 flex min-h-12 items-center justify-center rounded-sm bg-accent font-semibold text-on-accent"
          >
            {action.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
