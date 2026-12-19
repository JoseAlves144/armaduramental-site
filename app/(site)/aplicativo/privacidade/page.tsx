import type { Metadata } from "next";
import { AppLink } from "@/components/ui/AppLink";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { requireFullSite } from "@/lib/site/guards";
import { site } from "@/lib/site/config";
import { legal } from "@/lib/site/legal";
import { ContactChannel } from "../../_components/ContactChannel";
import { TextPage } from "../../_components/TextPage";

/** Versão deste texto (AAAA-MM-DD). Mudou o app (permissões, dados)? Atualize o texto e a data. */
const UPDATED_AT = "2026-12-19";

export const metadata: Metadata = {
  title: "Política de Privacidade do app",
  description:
    "O aplicativo Armadura Mental não coleta nenhum dado: tudo fica criptografado no seu celular, sem conta e sem internet.",
  alternates: { canonical: "/aplicativo/privacidade" },
};

/**
 * Política de Privacidade do APP (exigida pela Google Play). Escrita a partir do código do app
 * (ArmaduraMental/, 1.2.0): manifesto final de release, banco SQLCipher com chave no Android Keystore,
 * backup cifrado com senha, compartilhamento só pela folha de compartilhamento do Android.
 */
export default function AppPrivacyPage() {
  requireFullSite();
  return (
    <TextPage
      eyebrow="Aplicativo"
      title="Política de Privacidade do app"
      lead="Resumo: o app Armadura Mental não coleta, não envia e não vende nenhum dado seu. Tudo o que você registra fica no seu celular, criptografado."
      updatedAt={UPDATED_AT}
      after={
        <Breadcrumb
          siteUrl={site.url}
          items={[
            { label: "Início", href: "/" },
            { label: "Aplicativo", href: "/aplicativo" },
            { label: "Privacidade do app" },
          ]}
        />
      }
    >
      <h2 id="responsavel">1. Quem é o responsável</h2>
      <p>
        O aplicativo Armadura Mental para Android é publicado por {legal.controller}. Dúvidas sobre privacidade:{" "}
        <ContactChannel />.
      </p>

      <h2 id="dados">2. Quais dados o app coleta</h2>
      <p>
        <strong>Nenhum.</strong> O app não tem conta, login nem servidor. Ele não tem permissão de acesso à internet,
        então não consegue enviar nada para fora do celular. Não há anúncios, rastreadores, análise de uso nem
        relatórios de erro automáticos.
      </p>
      <p>
        O que você registra (nome do personagem, missões, conclusões, progresso, conquistas, juramentos, diário e a área
        privada) fica somente no seu aparelho.
      </p>
      <p>
        O <strong>Diário do Guerreiro</strong> guarda o humor, a energia e a nota que você decidir escrever. Ele é
        opcional, pode ficar dentro da área privada e cada registro recente pode ser apagado no próprio app. Serve para
        você se observar: não é um diagnóstico nem substitui um profissional de saúde.
      </p>

      <h2 id="armazenamento">3. Como os dados ficam guardados no celular</h2>
      <ul>
        <li>
          Em um banco de dados criptografado (SQLCipher). A chave fica no cofre de chaves do Android (Android Keystore)
          e não sai do aparelho.
        </li>
        <li>
          O backup automático do Android (cópia para a nuvem do Google) fica <strong>desligado</strong> para o app: os
          dados não são copiados para fora do celular sem você pedir.
        </li>
        <li>
          A <strong>área privada</strong> só abre com a biometria ou o bloqueio de tela do celular, e volta a se trancar
          quando você fica mais de um minuto fora do app.
        </li>
      </ul>

      <h2 id="permissoes">4. Permissões que o app usa</h2>
      <ul>
        <li>
          <strong>Notificações:</strong> para os lembretes que você ligar. No Android 13 ou mais recente, o próprio
          celular pede a sua autorização.
        </li>
        <li>
          <strong>Iniciar com o celular:</strong> para reagendar os lembretes depois que o aparelho é reiniciado.
        </li>
        <li>
          <strong>Biometria:</strong> para abrir a área privada. A biometria é verificada pelo Android; o app nunca vê
          nem guarda a sua digital ou o seu rosto.
        </li>
        <li>
          <strong>Estado da rede, manter ativo e serviço em primeiro plano:</strong> pedidas automaticamente pela
          biblioteca do Android que atualiza o widget da tela inicial (WorkManager). O app não usa a rede: sem a
          permissão de internet, nada é enviado.
        </li>
      </ul>

      <h2 id="compartilhar">5. Backup e compartilhamento: só quando você decide</h2>
      <ul>
        <li>
          <strong>Backup:</strong> gera um arquivo criptografado com uma senha que só você conhece, salvo onde você
          escolher. Sem a senha, ninguém abre o arquivo, nem a Armadura Mental.
        </li>
        <li>
          <strong>Cards para compartilhar:</strong> as imagens são criadas no celular e só saem dele se você as enviar
          pela tela de compartilhamento do Android (para o app que você escolher). Missões da área privada nunca
          aparecem nos cards.
        </li>
      </ul>

      <h2 id="excluir">6. Como apagar seus dados</h2>
      <p>
        Como tudo fica no celular, você tem controle total: apague os dados do app em Configurações do Android › Apps ›
        Armadura Mental › Armazenamento › Limpar dados, ou desinstale o app. Arquivos de backup que você salvou ficam
        onde você os guardou; apague-os por lá. Não existe cópia dos seus dados com a Armadura Mental.
      </p>

      <h2 id="loja">7. Google Play</h2>
      <p>
        O download e as atualizações passam pela Google Play, que segue a política de privacidade do Google. Se você
        entrar na <AppLink href="/aplicativo#lista">lista do app</AppLink> pelo site (para receber o aviso de lançamento
        ou o convite do beta), o seu e-mail é tratado conforme a{" "}
        <AppLink href="/politica-de-privacidade">Política de Privacidade do site</AppLink>.
      </p>

      <h2 id="mudancas">8. Mudanças</h2>
      <p>
        Se o app passar a tratar qualquer dado, esta página será atualizada antes da versão que trouxer a mudança, e a
        data no topo indicará a revisão.
      </p>
    </TextPage>
  );
}
