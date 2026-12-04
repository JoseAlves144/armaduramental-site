import { AppLink as Link } from "@/components/ui/AppLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, type BreadcrumbItem } from "@/lib/seo/json-ld";

/**
 * Trilha de navegação (doc 02 §2): visível + JSON-LD BreadcrumbList com os mesmos itens.
 * O último item é a página atual (aria-current="page", sem link).
 */
export function Breadcrumb({ items, siteUrl }: { items: BreadcrumbItem[]; siteUrl: string }) {
  return (
    <>
      <nav aria-label="Trilha de navegação" className="text-sm text-ink-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                {isLast || !item.href ? (
                  <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-ink" : undefined}>
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="underline-offset-4 hover:text-ink hover:underline">
                    {item.label}
                  </Link>
                )}
                {!isLast ? (
                  <span aria-hidden className="text-line">
                    ›
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(siteUrl, items)} />
    </>
  );
}
