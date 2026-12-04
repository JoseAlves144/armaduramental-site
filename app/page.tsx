import { Crest } from "@/components/brand/Crest";
import { site } from "@/lib/site/config";

/**
 * Página provisória "em construção" (S0). Fica fora do Google (noindex) até o lançamento na S3.
 * Na S1 dá lugar à Home real do wireframe (docs/03-WIREFRAMES.md).
 */
export default function Home() {
  return (
    <main id="conteudo" className="relative isolate flex flex-1 items-center overflow-hidden px-[max(20px,4vw)] py-24">
      <Crest className="pointer-events-none absolute top-1/2 -right-[6vw] -z-10 w-[min(60vw,560px)] -translate-y-1/2 text-gold opacity-[0.07]" />

      <div className="mx-auto w-full max-w-page">
        <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.08em] text-mist uppercase">
          <Crest className="h-7 w-6 text-gold" />
          {site.name}
        </p>

        <h1 className="mt-10 max-w-[13ch] text-[clamp(2.5rem,6.4vw,4.5rem)] font-bold tracking-[-0.02em]">
          A motivação acaba. A disciplina <span className="text-gold">permanece.</span>
        </h1>

        <p className="mt-6 max-w-[46ch] text-[clamp(1.0625rem,1.6vw,1.25rem)] text-mist">
          O site oficial está sendo forjado, placa por placa. Enquanto isso, o método acontece todos os dias no
          Instagram.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={site.social.instagram}
            className="duration-hover inline-flex min-h-11 items-center rounded-sm bg-gold px-5 font-semibold text-night transition-[filter] ease-forge hover:brightness-110"
          >
            Seguir @armaduramental
          </a>
        </div>

        <div
          className="mt-14 h-[3px] max-w-[420px] overflow-hidden rounded-full bg-white/8"
          role="img"
          aria-label="Construção do site em andamento"
        >
          <div className="h-full w-[18%] origin-left animate-[forge-fill_1.6s_0.3s_both] rounded-full bg-aether ease-forge" />
        </div>
        <p className="mt-3 text-sm text-mist">Forje sua armadura. Um dia de cada vez.</p>
      </div>
    </main>
  );
}
