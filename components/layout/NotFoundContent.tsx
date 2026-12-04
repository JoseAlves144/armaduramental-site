import { Crest } from "@/components/brand/Crest";
import { Button } from "@/components/ui/Button";

/** Conteúdo da 404 da marca (doc 03). Usado pela 404 global e pela 404 de dentro do site. */
export function NotFoundContent({ action }: { action: { label: string; href: string } }) {
  return (
    <main id="conteudo" className="container-page flex flex-1 flex-col items-start justify-center py-24">
      <Crest className="h-14 w-12 text-accent" />
      <p className="mt-8 text-sm font-semibold tracking-[0.08em] text-ink-muted uppercase">Erro 404</p>
      <h1 className="mt-3 max-w-[18ch] text-[clamp(2rem,5vw,3.25rem)] font-bold">
        Esta página não existe. Mas o hábito de hoje continua existindo.
      </h1>
      <p className="mt-5 max-w-[52ch] text-ink-muted">
        O endereço pode ter mudado, ou esta parte do site ainda está sendo forjada.
      </p>
      <div className="mt-8">
        <Button href={action.href}>{action.label}</Button>
      </div>
    </main>
  );
}
