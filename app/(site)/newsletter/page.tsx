import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { EDITIONS_PATH, EditionList, NewsletterSignup } from "@/features/newsletter";
import { repositories } from "@/services";
import { requireFullSite } from "@/lib/site/guards";
import { subscribeAction } from "../_newsletter/actions";
import { newsletterEnabled } from "../_newsletter/deps";
import { TextPage } from "../_components/TextPage";

export const metadata: Metadata = {
  title: "Newsletter",
  description:
    "Uma carta por semana com um método testado e a fonte. Ao se inscrever, você recebe o Protocolo de 30 dias.",
  alternates: { canonical: "/newsletter" },
};

/** Inscrição na carta semanal e, quando houver cartas publicadas, as últimas do arquivo (S-45). */
export default async function NewsletterPage() {
  requireFullSite();
  const editions = (await repositories.editions.listEditions()).slice(0, 3);
  return (
    <TextPage
      eyebrow="Newsletter"
      title="Uma carta por semana. Um sistema por carta."
      lead="Aos domingos: um método de hábito, foco ou estudo, explicado com a fonte e com a ação de hoje. Leitura de cinco minutos."
      after={
        <>
          <NewsletterSignup
            titleId="newsletter-form-titulo"
            heading="Receber o Protocolo e a carta"
            action={subscribeAction}
            enabled={newsletterEnabled}
            source="newsletter"
          />
          {editions.length > 0 ? (
            <section aria-labelledby="cartas-titulo" className="mt-16">
              <h2 id="cartas-titulo" className="text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
                Últimas cartas
              </h2>
              <div className="mt-6">
                <EditionList editions={editions} headingLevel={3} />
              </div>
              <div className="mt-6">
                <Button href={EDITIONS_PATH} variant="secondary">
                  Ver todas as cartas
                </Button>
              </div>
            </section>
          ) : null}
        </>
      }
    >
      <h2 id="o-que-chega">O que chega no seu e-mail</h2>
      <ul>
        <li>Na hora: o Protocolo de 30 dias em PDF, um passo por dia.</li>
        <li>Todo domingo: uma carta curta com um método testado, a fonte e o que fazer na semana.</li>
        <li>Nunca: spam, promessa milagrosa ou venda disfarçada. Sair é um clique.</li>
      </ul>
    </TextPage>
  );
}
