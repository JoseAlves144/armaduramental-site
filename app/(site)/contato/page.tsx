import type { Metadata } from "next";
import { ContactForm } from "@/features/contact";
import { requireFullSite } from "@/lib/site/guards";
import { site } from "@/lib/site/config";
import { legal } from "@/lib/site/legal";
import { TextPage } from "../_components/TextPage";
import { contactAction } from "../_contact/actions";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Armadura Mental: dúvidas sobre os conteúdos, o aplicativo, parcerias e imprensa.",
  alternates: { canonical: "/contato" },
};

/** Contato (S-39): formulário que salva no painel e avisa por e-mail, mais os canais diretos. */
export default function ContactPage() {
  requireFullSite();
  return (
    <TextPage
      eyebrow="Contato"
      title="Fale com a gente."
      lead={
        <>
          Dúvida sobre um conteúdo, sugestão para o app, parceria ou imprensa: escreva abaixo. Se preferir, use o e-mail{" "}
          <a href={`mailto:${legal.contactEmail}`} className="underline underline-offset-2 hover:text-ink">
            {legal.contactEmail}
          </a>{" "}
          ou o Direct do{" "}
          <a
            href={site.social.instagram}
            rel="noopener noreferrer"
            target="_blank"
            className="underline underline-offset-2 hover:text-ink"
          >
            Instagram
          </a>
          .
        </>
      }
      after={<ContactForm action={contactAction} />}
    />
  );
}
