import { AppLink as Link } from "@/components/ui/AppLink";
import { ATTRIBUTES } from "@/types/attribute";
import { categoryHref, type CategoryWithCount } from "../domain/article";

/** Categorias como "fichas" com a etiqueta do atributo do app (mesmo sistema dos carrosséis). */
export function CategoryChips({ categories }: { categories: CategoryWithCount[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {categories.map((category) => (
        <li key={category.slug}>
          <Link
            href={categoryHref(category)}
            className="duration-hover inline-flex min-h-11 items-center gap-2.5 rounded-sm border border-line px-4 text-[0.9375rem] transition-colors hover:bg-surface-hover"
          >
            {category.name}
            <span className="text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-muted">
              <span className="sr-only">(atributo {ATTRIBUTES[category.attribute].label}; </span>
              <span aria-hidden>{ATTRIBUTES[category.attribute].code} +</span>
              <span className="sr-only">
                {category.articleCount} {category.articleCount === 1 ? "artigo" : "artigos"})
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
