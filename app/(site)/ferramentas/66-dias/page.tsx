import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { AppLink } from "@/components/ui/AppLink";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { NewsletterSignup } from "@/features/newsletter";
import {
  HABIT_STUDY,
  HabitCalculatorForm,
  HabitPlanResult,
  TOOLS,
  habitPlan,
  parseHabitInput,
  planQuery,
  todayInBrazil,
  toolHref,
} from "@/features/tools";
import { findReference, formatReference } from "@/lib/references/verified";
import { faqJsonLd, webApplicationJsonLd } from "@/lib/seo/json-ld";
import { site } from "@/lib/site/config";
import { requireFullSite } from "@/lib/site/guards";
import { canLink } from "@/lib/site/links";
import { subscribeAction } from "../../_newsletter/actions";
import { newsletterEnabled } from "../../_newsletter/deps";

const tool = TOOLS.find((t) => t.slug === "66-dias")!;
const PATH = toolHref(tool);
/** Artigo que explica o estudo (mesmo endereço usado no Lighthouse do CI). */
const ARTICLE_PATH = "/blog/habitos/quanto-tempo-leva-para-formar-um-habito";
const study = findReference(HABIT_STUDY.referenceId)!;

export const metadata: Metadata = {
  title: "Calculadora de 66 dias: quando seu hábito fica automático",
  description:
    "Escolha um hábito e o dia 1: veja o seu dia 66, a faixa real do estudo (18 a 254 dias) e baixe um calendário para marcar. Grátis, sem cadastro.",
  alternates: { canonical: PATH },
};

const FAQ = [
  {
    question: "Leva mesmo 66 dias para formar um hábito?",
    answer: `66 dias foi a mediana de um estudo da University College London (${HABIT_STUDY.analyzed} pessoas analisadas): metade chegou antes, metade depois. A faixa foi de ${HABIT_STUDY.minDays} a ${HABIT_STUDY.maxDays} dias. Use o dia 66 como marco, não como prazo.`,
  },
  {
    question: "E os 21 dias?",
    answer:
      "Os 21 dias são um mito popular, sem base nesse estudo. Hábitos simples, como beber água, ficaram automáticos mais rápido; hábitos mais difíceis, como exercício, levaram mais tempo.",
  },
  {
    question: "Se eu falhar um dia, tenho que recomeçar?",
    answer:
      "Não. No estudo, perder um dia isolado não comprometeu a formação do hábito. O que importa é voltar no dia seguinte.",
  },
  {
    question: "O site guarda o que eu escrevo?",
    answer:
      "Não. O hábito e a data ficam só no endereço da página, para montar o calendário e o arquivo de agenda. Não há cadastro.",
  },
];

/** Calculadora "66 dias" (S-43): formulário sem JavaScript, resultado no endereço, calendário para imprimir. */
export default function SixtySixDaysPage({ searchParams }: PageProps<"/ferramentas/66-dias">) {
  requireFullSite();
  const url = new URL(PATH, site.url).toString();

  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      <div className="container-reading pt-12 md:pt-16 print:pt-0">
        <div className="print:hidden">
          <Breadcrumb
            siteUrl={site.url}
            items={[
              { label: "Início", href: "/" },
              { label: "Ferramentas", href: "/ferramentas" },
              { label: tool.name },
            ]}
          />
        </div>
        <header className="mt-8 print:hidden">
          <p className="text-sm font-semibold tracking-[0.08em] text-accent uppercase">Ferramenta grátis</p>
          <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] leading-tight font-bold">{tool.name}</h1>
          <p className="mt-5 text-lg text-ink-muted">
            Quanto tempo até um hábito ficar automático? Escolha o hábito e o dia 1: você vê o seu dia 66, a faixa real
            do estudo e leva um calendário para marcar cada dia cumprido.
          </p>
        </header>

        <div className="mt-10">
          <Suspense fallback={<p aria-busy="true">Carregando a calculadora…</p>}>
            <Calculator searchParams={searchParams} />
          </Suspense>
        </div>

        <section aria-labelledby="estudo-titulo" className="mt-16 print:hidden">
          <h2 id="estudo-titulo" className="text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
            De onde vem o número 66
          </h2>
          <div className="article-prose mt-4">
            <p>
              Em 2010, pesquisadores da University College London pediram a {HABIT_STUDY.participants} voluntários que
              repetissem um comportamento novo todos os dias, no mesmo contexto, e medissem o quanto ele ficava
              automático. Nos {HABIT_STUDY.analyzed} analisados, o tempo mediano até a automaticidade foi de{" "}
              {HABIT_STUDY.medianDays} dias, com enorme variação: de {HABIT_STUDY.minDays} a {HABIT_STUDY.maxDays} dias.
            </p>
            <p>
              Dois achados importam para quem está começando: o tempo depende do hábito e da pessoa, e falhar um dia
              isolado não desfez o processo. Por isso esta calculadora mostra a faixa inteira, e não só uma data.
            </p>
            <p>
              Fonte:{" "}
              <a href={study.url} rel="noopener noreferrer">
                {formatReference(study)}
              </a>
            </p>
          </div>
          {canLink(ARTICLE_PATH) ? (
            <p className="mt-5">
              <AppLink href={ARTICLE_PATH} className="font-semibold text-accent underline-offset-2 hover:underline">
                Leia a explicação completa do estudo →
              </AppLink>
            </p>
          ) : null}
        </section>

        <section aria-labelledby="faq-titulo" className="mt-14 mb-16 print:hidden">
          <h2 id="faq-titulo" className="text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
            Perguntas frequentes
          </h2>
          <Accordion className="mt-5" items={FAQ} />
        </section>
      </div>

      <div className="print:hidden">
        {canLink("/aplicativo") ? (
          <Section labelledBy="app-titulo" tone="deep">
            <div className="container-reading px-0">
              <h2 id="app-titulo" className="text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
                Prefere marcar no celular?
              </h2>
              <p className="mt-3 text-ink-muted">
                No app Armadura Mental, cada dia cumprido vira XP e fortalece um atributo. Falhar zera só a sequência,
                nunca o progresso.
              </p>
              <div className="mt-5">
                <Button href="/aplicativo#lista" variant="secondary">
                  Entrar na lista do app
                </Button>
              </div>
            </div>
          </Section>
        ) : null}
        <Section labelledBy="newsletter-titulo">
          <NewsletterSignup
            titleId="newsletter-titulo"
            action={subscribeAction}
            enabled={newsletterEnabled}
            source="ferramenta:66-dias"
          />
        </Section>
      </div>

      <JsonLd
        data={[
          webApplicationJsonLd(site, { url, name: tool.name, description: tool.description }),
          ...[faqJsonLd(FAQ)].filter((item) => item !== null),
        ]}
      />
    </main>
  );
}

async function Calculator({ searchParams }: { searchParams: PageProps<"/ferramentas/66-dias">["searchParams"] }) {
  const params = await searchParams;
  const now = new Date();
  const input = parseHabitInput({ habit: params.habito, start: params.inicio }, now);
  const invalidDate = params.inicio !== undefined && input === null;
  return (
    <>
      <HabitCalculatorForm
        action={PATH}
        habit={input?.habit === "meu novo hábito" ? undefined : input?.habit}
        start={input?.start ?? todayInBrazil(now)}
        dateError={invalidDate ? "Use um dia real entre o ano passado e os próximos dois anos." : undefined}
      />
      {input ? (
        <HabitPlanResult plan={habitPlan(input)} calendarHref={`${PATH}/agenda.ics?${planQuery(input)}`} />
      ) : null}
    </>
  );
}
