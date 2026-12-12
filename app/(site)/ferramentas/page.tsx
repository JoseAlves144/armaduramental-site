import type { Metadata } from "next";
import { AppLink } from "@/components/ui/AppLink";
import { TOOLS, toolHref } from "@/features/tools";
import { requireFullSite } from "@/lib/site/guards";
import { TextPage } from "../_components/TextPage";

export const metadata: Metadata = {
  title: "Ferramentas",
  description: "Ferramentas gratuitas da Armadura Mental para criar hábitos com base em ciência. Sem cadastro.",
  alternates: { canonical: "/ferramentas" },
};

/** Ferramentas gratuitas (S6, doc 02). Sem cadastro: o convite para a carta aparece dentro de cada ferramenta. */
export default function ToolsPage() {
  requireFullSite();
  return (
    <TextPage
      eyebrow="Ferramentas"
      title="Ferramentas grátis."
      lead="Pequenas ferramentas para transformar o que a ciência mostra em ação de hoje. Sem cadastro."
      after={
        <ul className="grid gap-4">
          {TOOLS.map((tool) => (
            <li key={tool.slug}>
              <AppLink
                href={toolHref(tool)}
                className="group block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent focus-visible:border-accent"
              >
                <h2 className="text-xl font-semibold group-hover:text-accent">{tool.name}</h2>
                <p className="mt-2 text-ink-muted">{tool.description}</p>
                <p className="mt-4 font-semibold text-accent">Abrir a ferramenta →</p>
              </AppLink>
            </li>
          ))}
        </ul>
      }
    />
  );
}
