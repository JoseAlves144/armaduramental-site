import type { Metadata } from "next";
import { AppLink } from "@/components/ui/AppLink";
import { CONTACT_LIMITS } from "@/features/contact";
import { POLICY } from "@/features/newsletter";
import { requireFullSite } from "@/lib/site/guards";
import { legal } from "@/lib/site/legal";
import { ContactChannel } from "../_components/ContactChannel";
import { TextPage } from "../_components/TextPage";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Quais dados a Armadura Mental coleta, para quê, por quanto tempo e como exercer seus direitos (LGPD).",
  alternates: { canonical: "/politica-de-privacidade" },
};

/** Política de Privacidade (S-28). Linguagem simples; cada prazo vem das mesmas constantes usadas pelo código. */
export default function PrivacyPage() {
  requireFullSite();
  return (
    <TextPage
      eyebrow="Legal"
      title="Política de Privacidade"
      lead="Coletamos o mínimo necessário, explicamos para quê e apagamos quando não precisamos mais. Esta página conta tudo, sem juridiquês."
      updatedAt={legal.updatedAt}
    >
      <h2 id="quem">1. Quem é o responsável</h2>
      <p>
        O responsável pelo tratamento dos seus dados (o “controlador”, na Lei Geral de Proteção de Dados, Lei nº
        13.709/2018) é {legal.controller}. Para qualquer assunto de privacidade, fale com a gente por:{" "}
        <ContactChannel />.
      </p>

      <h2 id="dados">2. Quais dados coletamos</h2>
      <ul>
        <li>
          <strong>Newsletter e materiais gratuitos:</strong> o seu e-mail e a página em que você se inscreveu.
        </li>
        <li>
          <strong>Lista do aplicativo:</strong> o seu e-mail e se você pediu para testar o beta. O próprio app não envia
          nenhum dado para nós (veja a <AppLink href="/aplicativo/privacidade">Política de Privacidade do app</AppLink>
          ).
        </li>
        <li>
          <strong>Formulário de contato:</strong> o seu nome, o seu e-mail, o assunto e a mensagem que você escreveu.
        </li>
        <li>
          <strong>Prova do seu consentimento:</strong> o texto exato que você aceitou, a versão desse texto, a data e a
          hora, um código derivado do seu IP (o IP em si não é guardado) e um resumo do navegador.
        </li>
        <li>
          <strong>Medição de audiência sem cookies:</strong> contamos visitas de forma agregada e anônima (Vercel Web
          Analytics). Não usamos cookies de rastreamento, não montamos perfil e não identificamos quem visita.
        </li>
        <li>
          <strong>Registros técnicos de segurança:</strong> a hospedagem registra por pouco tempo dados técnicos das
          requisições (como IP e horário) para proteger o site contra ataques. Ao enviar um formulário, o idioma do
          navegador e o país aproximado da conexão são usados na hora, só para barrar robôs, e não são guardados.
        </li>
      </ul>
      <p>
        Não pedimos telefone, CPF nem dados sensíveis (o nome, só no formulário de contato). Não vendemos nem alugamos
        dados a ninguém.
      </p>

      <h2 id="finalidades">3. Para que usamos e com qual base legal</h2>
      <ul>
        <li>
          <strong>Enviar o material que você pediu e a carta semanal:</strong> com o seu consentimento (art. 7º, I). A
          inscrição só vale depois que você confirma pelo link enviado ao seu e-mail.
        </li>
        <li>
          <strong>Avisar sobre o aplicativo (lançamento e convite para o beta):</strong> com o seu consentimento (art.
          7º, I), dado separadamente do da carta semanal e também confirmado por e-mail.
        </li>
        <li>
          <strong>Responder a sua mensagem de contato:</strong> legítimo interesse e atendimento ao seu pedido (art. 7º,
          V e IX). A mensagem chega ao nosso e-mail para que possamos responder.
        </li>
        <li>
          <strong>Comprovar que você consentiu:</strong> a lei atribui a nós o dever de provar o consentimento (art. 8º,
          § 2º).
        </li>
        <li>
          <strong>Evitar abusos (robôs e envios em massa):</strong> legítimo interesse (art. 7º, IX), usando apenas o
          código derivado do IP.
        </li>
      </ul>

      <h2 id="compartilhamento">4. Com quem os dados são compartilhados</h2>
      <p>Só com empresas que operam o site em nosso nome (os “operadores”), cada uma com a função mínima necessária:</p>
      <ul>
        <li>
          <strong>Vercel</strong> (hospedagem do site e medição de audiência sem cookies), com servidores nos Estados
          Unidos.
        </li>
        <li>
          <strong>Neon</strong> (banco de dados onde fica a lista de inscritos), com servidores nos Estados Unidos.
        </li>
        <li>
          <strong>Brevo</strong> (envio dos e-mails, inclusive o aviso de mensagem nova do contato), empresa da União
          Europeia.
        </li>
      </ul>
      <p>
        Por isso, seus dados podem ser transferidos para fora do Brasil. Essas empresas se comprometem por contrato a
        proteger os dados em nível compatível com a LGPD (art. 33).
      </p>

      <h2 id="prazos">5. Por quanto tempo guardamos</h2>
      <ul>
        <li>Inscrição confirmada: enquanto você continuar na lista.</li>
        <li>
          Inscrição não confirmada: o e-mail é anonimizado depois de {POLICY.retentionDays} dias. O link de confirmação
          vence em 48 horas.
        </li>
        <li>
          Saiu da lista: o e-mail é anonimizado {POLICY.retentionDays} dias depois da saída. O link “Sair da lista” tira
          você de todas as listas (carta semanal e app).
        </li>
        <li>
          Mensagens de contato: apagadas automaticamente {CONTACT_LIMITS.retentionDays} dias (12 meses) depois do envio,
          ou antes, se você pedir.
        </li>
        <li>
          Prova do consentimento: guardada sem o seu e-mail (anonimizada), pelo tempo em que a lei puder exigir a
          comprovação.
        </li>
      </ul>

      <h2 id="direitos">6. Seus direitos</h2>
      <p>Pela LGPD (art. 18), você pode, a qualquer momento e sem custo:</p>
      <ul>
        <li>confirmar se tratamos dados seus e ter acesso a eles;</li>
        <li>corrigir dados incompletos ou errados;</li>
        <li>pedir a anonimização, o bloqueio ou a eliminação dos dados;</li>
        <li>pedir a portabilidade dos dados;</li>
        <li>saber com quem os dados foram compartilhados;</li>
        <li>revogar o consentimento, o que encerra os envios.</li>
      </ul>
      <p>
        Para sair da lista, use o link “Sair da lista” no fim de qualquer carta: um clique, sem perguntas. Para excluir
        seus dados, use o formulário da página <AppLink href="/lgpd">LGPD</AppLink>. Para os demais pedidos, fale com a
        gente por <ContactChannel />. Respondemos em até 15 dias. Se não ficar satisfeito, você pode reclamar à
        Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2 id="cookies">7. Cookies</h2>
      <p>
        O site público não usa cookies de rastreamento nem de publicidade. O único cookie existente é o de sessão do
        painel administrativo, usado apenas pela equipe que publica o conteúdo.
      </p>

      <h2 id="seguranca">8. Segurança</h2>
      <p>
        Todo o tráfego é criptografado (HTTPS). Os links enviados por e-mail são assinados e vencem. O acesso à lista é
        restrito à equipe, e ninguém consegue alterar ou apagar os registros de consentimento.
      </p>

      <h2 id="idade">9. Idade mínima</h2>
      <p>A newsletter, a lista do app e o formulário de contato são destinados a maiores de 18 anos.</p>

      <h2 id="mudancas">10. Mudanças nesta política</h2>
      <p>
        Se esta política mudar, a data no topo da página é atualizada. Mudanças importantes são avisadas na carta
        semanal antes de valerem.
      </p>
    </TextPage>
  );
}
