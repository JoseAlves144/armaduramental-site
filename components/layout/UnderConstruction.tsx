import { Crest } from "@/components/brand/Crest";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

/**
 * Página provisória exibida na produção até o lançamento (S3). Local, CI e previews mostram o site completo
 * (ver `showFullSite` em lib/site/config.ts).
 */
export function UnderConstruction({ siteName, instagram }: { siteName: string; instagram: string }) {
  return (
    <main
      id="conteudo"
      className="relative isolate flex min-h-dvh flex-1 items-center overflow-hidden px-[max(20px,4vw)] py-24"
    >
      <Crest className="pointer-events-none absolute top-1/2 -right-[6vw] -z-10 w-[min(60vw,560px)] -translate-y-1/2 text-accent opacity-[0.07]" />

      <div className="mx-auto w-full max-w-page">
        <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.08em] text-ink-muted uppercase">
          <Crest className="h-7 w-6 text-accent" />
          {siteName}
        </p>

        <h1 className="mt-10 max-w-[13ch] text-[clamp(2.5rem,6.4vw,4.5rem)] font-bold tracking-[-0.02em]">
          A motivação acaba. A disciplina <span className="text-accent">permanece.</span>
        </h1>

        <p className="mt-6 max-w-[46ch] text-[clamp(1.0625rem,1.6vw,1.25rem)] text-ink-muted">
          O site oficial está sendo forjado, placa por placa. Enquanto isso, o método acontece todos os dias no
          Instagram.
        </p>

        <div className="mt-9">
          <Button href={instagram}>Seguir @armaduramental</Button>
        </div>

        <ProgressBar value={0.18} label="Construção do site em andamento" className="mt-14 max-w-[420px]" />
        <p className="mt-3 text-sm text-ink-muted">Forje sua armadura. Um dia de cada vez.</p>
      </div>
    </main>
  );
}
