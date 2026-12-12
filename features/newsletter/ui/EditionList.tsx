import { AppLink } from "@/components/ui/AppLink";
import { editionHref, editionLabel, formatSentAt, type NewsletterEditionSummary } from "../domain/edition";

/** Lista de cartas publicadas (arquivo e página da newsletter). `headingLevel` mantém a hierarquia de cada página. */
export function EditionList({
  editions,
  headingLevel = 2,
}: {
  editions: NewsletterEditionSummary[];
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className="grid gap-4">
      {editions.map((edition) => (
        <li key={edition.slug}>
          <AppLink
            href={editionHref(edition)}
            className="group block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent focus-visible:border-accent"
          >
            <p className="text-sm text-ink-muted">
              <span className="font-mono text-accent">{editionLabel(edition)}</span> ·{" "}
              <time dateTime={edition.sentAt}>{formatSentAt(edition.sentAt)}</time>
            </p>
            <Heading className="mt-2 text-xl font-semibold group-hover:text-accent">{edition.title}</Heading>
            <p className="mt-2 text-ink-muted">{edition.excerpt}</p>
          </AppLink>
        </li>
      ))}
    </ol>
  );
}
