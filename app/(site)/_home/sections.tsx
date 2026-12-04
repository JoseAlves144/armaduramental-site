import { Crest } from "@/components/brand/Crest";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Section } from "@/components/ui/Section";

/**
 * Seções de texto fixo da Home (wireframe, doc 03). Ficam em `_home/` (pasta privada: não vira rota).
 * Voz da marca: calma, direta, sem exclamação e sem clichê de coach (lista proibida da Plataforma de Marca).
 */

export function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="relative isolate overflow-hidden bg-[radial-gradient(1200px_600px_at_80%_0%,var(--color-surface-hover)_0%,var(--color-canvas)_60%)] pt-[clamp(72px,11vw,140px)] pb-[clamp(56px,8vw,96px)]"
    >
      <Crest className="pointer-events-none absolute top-1/2 -right-[4vw] -z-10 w-[min(52vw,560px)] -translate-y-1/2 text-accent opacity-[0.07]" />
      <div className="container-page">
        <h1 id="hero-titulo" className="max-w-[13ch] text-[clamp(2.5rem,6.4vw,4.5rem)] font-bold tracking-[-0.02em]">
          A motivação acaba. A disciplina <span className="text-accent">permanece.</span>
        </h1>
        <p className="mt-6 max-w-[46ch] text-[clamp(1.0625rem,1.6vw,1.25rem)] text-ink-muted">
          Ciência do comportamento transformada em sistemas práticos de hábito, foco e estudo. Um dia de cada vez.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button href="/comece" size="lg">
            Começar o Protocolo de 30 dias
          </Button>
          <Button href="/blog" variant="ghost" size="lg">
            Ler os artigos →
          </Button>
        </div>
        <ProgressBar value={0.37} decorative className="mt-14 max-w-[420px]" />
      </div>
    </section>
  );
}

const PILLARS = [
  {
    kicker: "Método",
    title: "Ciência, com fonte",
    text: "Cada afirmação aponta para o estudo. Quando a ciência revisou uma ideia, você fica sabendo.",
  },
  {
    kicker: "Sistema",
    title: "Pequeno o bastante para repetir",
    text: "Dia mínimo, gatilhos claros e recomeço rápido. Consistência vence intensidade.",
  },
  {
    kicker: "Progresso",
    title: "Visível, todos os dias",
    text: "Atributos, níveis e registro. Ver o avanço é o que mantém o hábito de pé.",
  },
];

export function Mission() {
  return (
    <Section labelledBy="missao-titulo">
      <h2 id="missao-titulo" className="sr-only">
        Como a Armadura Mental ensina disciplina
      </h2>
      <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
        {PILLARS.map((pillar) => (
          <li key={pillar.kicker}>
            <p className="font-display text-sm font-semibold text-accent">{pillar.kicker}</p>
            <h3 className="mt-3 text-xl font-semibold">{pillar.title}</h3>
            <p className="mt-2 text-ink-muted">{pillar.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Community() {
  return (
    <Section labelledBy="comunidade-titulo" tone="deep">
      <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Badge>Comunidade</Badge>
          <h2 id="comunidade-titulo" className="mt-4 text-[clamp(1.625rem,3vw,2.25rem)] font-semibold">
            Ninguém forja sozinho.
          </h2>
          <p className="mt-4 max-w-[52ch] text-ink-muted">
            O desafio atual é o Protocolo 2027: 30 dias, três hábitos, um registro por dia. Publique seu check-in com{" "}
            <strong className="font-semibold text-ink">#ForjaDiaria</strong> e acompanhe quem está no mesmo caminho.
          </p>
        </div>
        <ul className="grid gap-3 text-[0.9375rem]">
          {[
            "Escolha 3 hábitos e o dia mínimo de cada um",
            "Registre todo dia, mesmo o dia ruim",
            "Falhou? Recomece no dia seguinte",
          ].map((step, index) => (
            <li key={step} className="flex items-center gap-4 rounded-sm border border-line bg-surface px-4 py-3">
              <span className="font-display text-sm font-semibold text-ink-muted">{index + 1}</span>
              {step}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function FinalCta() {
  return (
    <Section labelledBy="cta-final-titulo" className="text-center">
      <h2 id="cta-final-titulo" className="text-[clamp(1.875rem,4vw,3rem)] font-semibold">
        Comece hoje. Um dia mínimo já conta.
      </h2>
      <div className="mt-8">
        <Button href="/comece" size="lg">
          Começar o protocolo
        </Button>
      </div>
    </Section>
  );
}
