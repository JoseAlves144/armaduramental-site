import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buttonClasses } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { NewsletterSignup } from "@/features/newsletter";
import { TOOLS, toolHref } from "@/features/tools";
import { site } from "@/lib/site/config";
import { requireFullSite } from "@/lib/site/guards";
import { subscribeAction } from "../../_newsletter/actions";
import { newsletterEnabled } from "../../_newsletter/deps";

const tool = TOOLS.find((t) => t.slug === "mural-do-plano")!;
const PATH = toolHref(tool);
/** Arquivos estáticos em public/downloads (gerados em ArmaduraMental-Marca/07_Automacoes/gerador-artes/mural-a4.html). */
const MURAL_PDF = "/downloads/mural-do-plano-2027.pdf";
const PREVIEW = "/downloads/mural-do-plano-2027-previa.png";

export const metadata: Metadata = {
  title: "Mural do Plano 2027: modelo para imprimir (PDF grátis)",
  description:
    "Troque o mural dos sonhos por um mural com desejo, obstáculo, plano “se… então…” e processo. Modelo A4 para imprimir, com exemplo e fontes. Download direto, sem cadastro.",
  alternates: { canonical: PATH },
};

const AREAS = [
  { n: 1, name: "Desejo", text: "Uma imagem da meta. Só uma." },
  { n: 2, name: "Obstáculo", text: "O que em você vai travar: cansaço, preguiça, celular." },
  { n: 3, name: "Plano", text: "Uma linha: “Se [obstáculo], então eu [ação]”." },
  { n: 4, name: "Processo", text: "Imagens da ação, não do resultado: o tênis, o livro, a planilha." },
];

/** Fontes E17–E20 de ArmaduraMental-Marca/08_Documentacao/REFERENCIAS-VERIFICADAS.md (conferidas em 13/12/2026). */
const SOURCES = [
  "Oettingen & Mayer (2002). The motivating function of thinking about the future: expectations versus fantasies. Journal of Personality and Social Psychology, 83(5).",
  "Kappes & Oettingen (2011). Positive fantasies about idealized futures sap energy. Journal of Experimental Social Psychology, 47(4).",
  "Pham & Taylor (1999). From thought to action: effects of process- versus outcome-based mental simulations on performance. Personality and Social Psychology Bulletin, 25(2).",
  "Wang, Wang & Gai (2021). A meta-analysis of the effects of mental contrasting with implementation intentions on goal attainment. Frontiers in Psychology, 12.",
];

/** Mural do Plano (dez/2026): material gratuito prometido no Reel de 22/12. Download direto, sem cadastro. */
export default function MuralPage() {
  requireFullSite();
  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      <div className="container-reading pt-12 md:pt-16">
        <Breadcrumb
          siteUrl={site.url}
          items={[{ label: "Início", href: "/" }, { label: "Ferramentas", href: "/ferramentas" }, { label: tool.name }]}
        />
        <header className="mt-8">
          <p className="text-sm font-semibold tracking-[0.08em] text-accent uppercase">Modelo grátis para imprimir</p>
          <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] leading-tight font-bold">{tool.name}</h1>
          <p className="mt-5 text-lg text-ink-muted">
            Mesma parede, mesmas imagens. Só que o mural mostra o caminho, não só a chegada. Imprima em A4, preencha à
            mão e cole onde a ação acontece.
          </p>
        </header>

        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,15rem)_1fr] md:items-start">
          {/* eslint-disable-next-line @next/next/no-img-element -- arquivo estático; next/image somaria JS ao site todo */}
          <img
            src={PREVIEW}
            alt="Prévia da página 1 do modelo: título Mural do Plano 2027 e quatro quadros numerados — desejo, obstáculo, plano e processo — para preencher."
            width={794}
            height={1123}
            className="w-full max-w-60 rounded-lg border border-line shadow-lg"
          />
          <div>
            <a href={MURAL_PDF} download className={buttonClasses({ size: "lg" })}>
              Baixar o PDF (A4, 2 páginas)
            </a>
            <p className="mt-3 text-sm text-ink-muted">PDF de 0,4 MB. Sem cadastro. Pode imprimir e compartilhar.</p>
            <ol className="mt-8 grid gap-4">
              {AREAS.map((area) => (
                <li key={area.n} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-canvas-deep font-bold text-accent"
                  >
                    {area.n}
                  </span>
                  <p>
                    <strong>{area.name}.</strong> <span className="text-ink-muted">{area.text}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <section aria-labelledby="porque-titulo" className="mt-16 mb-16">
          <h2 id="porque-titulo" className="text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
            Por que não só fotos da meta pronta?
          </h2>
          <div className="article-prose mt-4">
            <p>
              Quem mais fantasiava com a meta já conquistada se esforçou menos e teve resultados piores. Imaginar o
              futuro ideal baixou a energia para agir. Estudantes que se imaginaram estudando tiraram nota maior do que
              os que imaginaram só a nota.
            </p>
            <p>
              Juntar desejo, obstáculo e um plano “se… então…” melhorou o alcance de metas numa meta-análise com 21
              estudos e 15.907 pessoas. O efeito é de pequeno a médio: o mural ajuda, mas quem faz é você.
            </p>
            <p>Fontes:</p>
            <ul>
              {SOURCES.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <Section labelledBy="newsletter-titulo">
        <NewsletterSignup
          titleId="newsletter-titulo"
          action={subscribeAction}
          enabled={newsletterEnabled}
          source="ferramenta:mural-do-plano"
        />
      </Section>
    </main>
  );
}
