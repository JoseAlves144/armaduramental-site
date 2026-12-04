import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/ui/Accordion";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Checkbox, Field, Input, Textarea } from "@/components/ui/Field";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { EmptyState, Section, SectionHeader } from "@/components/ui/Section";
import { ArticleCard } from "@/features/blog";
import { tokenNames, type DesignTokens } from "@/lib/design-tokens/generate";
import { site } from "@/lib/site/config";
import { repositories } from "@/services";
import tokensJson from "@/styles/tokens.json";

/**
 * Catálogo vivo do design system "Forja" (S-13). Página interna: fora do Google e indisponível na produção
 * antes do lançamento. Cada componente aparece com variantes e estados; o tema segue o do sistema.
 */
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const tokens = tokensJson as unknown as DesignTokens;

export default async function DesignSystemPage() {
  if (!site.showFullSite) notFound();
  const [article] = await repositories.articles.listArticles();

  return (
    <main id="conteudo" className="flex-1">
      <div className="container-page pt-12">
        <Breadcrumb siteUrl={site.url} items={[{ label: "Início", href: "/" }, { label: "Design system" }]} />
        <h1 className="mt-6 text-[clamp(2rem,5vw,3.25rem)] font-bold">Design system “Forja”</h1>
        <p className="mt-4 max-w-[62ch] text-ink-muted">
          Os mesmos tokens do app Android e das artes do Instagram. Mude o tema do seu sistema (claro/escuro) para ver
          os dois modos. Documentação em <code>components/CATALOGO.md</code> e <code>docs/04-DESIGN-SYSTEM.md</code>.
        </p>
      </div>

      <Section labelledBy="ds-cores">
        <SectionHeader id="ds-cores" title="Cores semânticas" description="Componentes usam só estes nomes." />
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-3.5">
          {tokenNames(tokens.theme).map((name) => (
            <li key={name} className="overflow-hidden rounded-sm border border-line">
              <div className="h-16" style={{ background: `var(--color-${name})` }} />
              <p className="bg-surface px-3 py-2.5 text-sm">
                <code>{name}</code>
                <span className="block text-xs text-ink-muted">{tokens.theme[name].$description}</span>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="ds-tipo">
        <SectionHeader id="ds-tipo" title="Tipografia" />
        <dl className="divide-y divide-line/60">
          {[
            [
              "Display · Sora 700",
              <span key="d" className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none font-bold">
                Forje sua armadura
              </span>,
            ],
            [
              "Título · Sora 600",
              <span key="t" className="font-display text-[1.75rem] font-semibold">
                Sistemas vencem a força de vontade
              </span>,
            ],
            [
              "Corpo · Inter 400",
              <span key="c">
                Um estudo acompanhou voluntários e encontrou média de 66 dias, com enorme variação entre as pessoas.
              </span>,
            ],
            [
              "Citação · Cormorant",
              <span key="q" className="font-serif text-[1.75rem] italic">
                Forje sua armadura. Um dia de cada vez.
              </span>,
            ],
          ].map(([label, sample]) => (
            <div key={label as string} className="grid gap-2 py-4 md:grid-cols-[180px_1fr] md:items-baseline">
              <dt className="text-sm text-ink-muted">{label}</dt>
              <dd>{sample}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="ds-botoes">
        <SectionHeader
          id="ds-botoes"
          title="Botões e etiquetas"
          description="No máximo um botão primário (dourado) por seção."
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primário</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="ghost">Discreto →</Button>
          <Button variant="secondary" disabled>
            Desabilitado
          </Button>
          <Button size="lg" variant="secondary">
            Grande
          </Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge>Hábitos · DIS +</Badge>
          <Badge variant="status">Em breve</Badge>
          <Badge variant="accent">Premium</Badge>
        </div>
      </Section>

      <Section labelledBy="ds-cartoes">
        <SectionHeader id="ds-cartoes" title="Cartão" description="O cartão inteiro é clicável; o link é o título." />
        <div className="max-w-md">{article ? <ArticleCard article={article} /> : null}</div>
      </Section>

      <Section labelledBy="ds-form">
        <SectionHeader id="ds-form" title="Formulários" />
        <div className="grid max-w-xl gap-5">
          <Field id="ds-nome" label="Nome" hint="Como você quer ser chamado nos e-mails.">
            {({ id, describedBy, invalid }) => <Input id={id} aria-describedby={describedBy} invalid={invalid} />}
          </Field>
          <Field id="ds-email" label="E-mail" error="Confira o e-mail digitado.">
            {({ id, describedBy, invalid }) => (
              <Input id={id} type="email" defaultValue="voce@" aria-describedby={describedBy} invalid={invalid} />
            )}
          </Field>
          <Field id="ds-mensagem" label="Mensagem">
            {({ id, describedBy }) => <Textarea id={id} aria-describedby={describedBy} />}
          </Field>
          <Checkbox id="ds-consentimento">Concordo em receber e-mails e li a Política de Privacidade.</Checkbox>
        </div>
      </Section>

      <Section labelledBy="ds-feedback">
        <SectionHeader id="ds-feedback" title="Alertas, progresso e estados" />
        <div className="grid max-w-2xl gap-3">
          <Alert>Novo artigo publicado no domingo.</Alert>
          <Alert tone="success">Confirme no seu e-mail. A primeira carta chega no domingo.</Alert>
          <Alert tone="warning">Este conteúdo será atualizado com a nova revisão do estudo.</Alert>
          <Alert tone="danger" title="Não foi possível enviar">
            Tente de novo em instantes.
          </Alert>
        </div>
        <ProgressBar value={11 / 30} label="Dia 11 de 30" showLabel className="mt-10 max-w-md" />
        <div className="mt-10 max-w-2xl">
          <EmptyState title="Nenhum artigo nesta categoria ainda">O primeiro sai no próximo domingo.</EmptyState>
        </div>
      </Section>

      <Section labelledBy="ds-acordeao">
        <SectionHeader id="ds-acordeao" title="Acordeão (FAQ)" />
        <Accordion
          className="max-w-2xl"
          items={[
            {
              question: "Perder um dia zera o hábito?",
              answer: "Não. No estudo dos 66 dias, falhas isoladas não comprometeram a formação do hábito.",
            },
            {
              question: "Preciso de motivação para começar?",
              answer: "Não. Precisa de um dia mínimo pequeno o bastante para cumprir num dia ruim.",
            },
          ]}
        />
      </Section>
    </main>
  );
}
