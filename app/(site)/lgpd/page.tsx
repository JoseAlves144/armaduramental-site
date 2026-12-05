import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";
import { AppLink } from "@/components/ui/AppLink";
import { EmailActionForm } from "@/features/newsletter";
import { requireFullSite } from "@/lib/site/guards";
import { requestDeletionAction } from "../_newsletter/actions";
import { newsletterEnabled } from "../_newsletter/deps";
import { ContactChannel } from "../_components/ContactChannel";
import { TextPage } from "../_components/TextPage";

export const metadata: Metadata = {
  title: "LGPD: seus direitos",
  description: "Como acessar, corrigir ou excluir seus dados da Armadura Mental, e como sair da newsletter.",
  alternates: { canonical: "/lgpd" },
};

/** Direitos do titular (S-28): resumo + pedido de exclusão com confirmação por e-mail. */
export default function LgpdPage() {
  requireFullSite();
  return (
    <TextPage
      eyebrow="Privacidade"
      title="Seus dados, suas regras."
      lead="Você pode sair da lista, ver ou excluir seus dados quando quiser. Sem formulário longo e sem precisar se explicar."
    >
      <h2 id="sair">Sair da newsletter</h2>
      <p>
        No fim de toda carta há o link <strong>“Sair da lista”</strong>. Um clique e os envios param na hora.
      </p>

      <h2 id="excluir">Excluir seus dados</h2>
      <p>
        Digite o e-mail inscrito. Enviamos um link de confirmação para ele, para garantir que ninguém apague os dados de
        outra pessoa. Ao confirmar, seu e-mail é removido da newsletter e do provedor de envio.
      </p>
      <div className="my-8">
        {newsletterEnabled ? (
          <EmailActionForm
            id="lgpd-email"
            action={requestDeletionAction}
            label="E-mail inscrito"
            submitLabel="Pedir exclusão"
          />
        ) : (
          <Alert tone="info">
            O pedido automático abre junto com a newsletter. Até lá, peça a exclusão por: <ContactChannel />.
          </Alert>
        )}
      </div>

      <h2 id="outros">Acesso, correção, portabilidade e outros pedidos</h2>
      <p>
        Fale com a gente por <ContactChannel />. Respondemos em até 15 dias. Os detalhes de quais dados guardamos, por
        quanto tempo e com quem compartilhamos estão na{" "}
        <AppLink href="/politica-de-privacidade">Política de Privacidade</AppLink>.
      </p>
    </TextPage>
  );
}
