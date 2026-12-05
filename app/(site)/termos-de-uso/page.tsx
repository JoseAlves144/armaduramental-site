import type { Metadata } from "next";
import { AppLink } from "@/components/ui/AppLink";
import { requireFullSite } from "@/lib/site/guards";
import { legal } from "@/lib/site/legal";
import { ContactChannel } from "../_components/ContactChannel";
import { TextPage } from "../_components/TextPage";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Regras de uso do site e do conteúdo da Armadura Mental.",
  alternates: { canonical: "/termos-de-uso" },
};

/** Termos de uso (S-28). */
export default function TermsPage() {
  requireFullSite();
  return (
    <TextPage
      eyebrow="Legal"
      title="Termos de uso"
      lead="As regras são poucas e simples. Ao usar o site, você concorda com elas."
      updatedAt={legal.updatedAt}
    >
      <h2 id="conteudo-educativo">1. Conteúdo educativo, não aconselhamento profissional</h2>
      <p>
        Os artigos, vídeos e materiais explicam o que a ciência do comportamento sabe sobre hábitos, foco, estudo e
        saúde, sempre com a fonte. Eles não substituem a orientação individual de médicos, psicólogos, nutricionistas,
        educadores físicos ou outros profissionais. Antes de mudar treino, alimentação, sono ou medicação, converse com
        um profissional.
      </p>

      <h2 id="direitos-autorais">2. Direitos autorais</h2>
      <p>
        Textos, imagens, marca e materiais da Armadura Mental são protegidos pela Lei de Direitos Autorais (Lei nº
        9.610/1998). Você pode compartilhar links e citar trechos curtos com crédito e link para a fonte. Copiar artigos
        inteiros, revender os materiais gratuitos ou usar a marca como se fosse sua não é permitido.
      </p>

      <h2 id="materiais">3. Newsletter e materiais gratuitos</h2>
      <p>
        Os materiais gratuitos são para uso pessoal. A inscrição na newsletter é opcional, exige confirmação por e-mail
        e pode ser cancelada a qualquer momento pelo link no fim de cada carta. O tratamento dos dados segue a{" "}
        <AppLink href="/politica-de-privacidade">Política de Privacidade</AppLink>.
      </p>

      <h2 id="links">4. Links para outros sites</h2>
      <p>
        Indicamos estudos, livros e outros sites quando eles ajudam. Não controlamos o conteúdo nem as políticas desses
        sites. Quando houver links de afiliado ou parcerias pagas, isso será informado de forma clara junto do link.
      </p>

      <h2 id="responsabilidade">5. Disponibilidade e responsabilidade</h2>
      <p>
        Trabalhamos para manter o site no ar e o conteúdo correto. Se encontrar um erro, avise: corrigimos e registramos
        a correção. O site pode passar por manutenções e mudanças sem aviso prévio.
      </p>

      <h2 id="lei">6. Lei aplicável</h2>
      <p>
        Estes termos seguem a lei brasileira, incluindo o Código de Defesa do Consumidor quando aplicável. Dúvidas? Fale
        com a gente por <ContactChannel />.
      </p>
    </TextPage>
  );
}
