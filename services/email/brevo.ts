import type { ContactSync, EmailMessage, Mailer } from "@/features/newsletter";
import type { EmailConfig } from "@/lib/email/config";

/**
 * Brevo (decisão D4): e-mails transacionais (confirmação, material, LGPD) e contatos da lista semanal.
 * API REST v3 com `fetch`, sem SDK (menos dependências). Documentação: https://developers.brevo.com
 */

const API = "https://api.brevo.com/v3";
const TIMEOUT_MS = 10_000;

export class BrevoError extends Error {
  constructor(
    readonly status: number,
    readonly operation: string,
  ) {
    super(`Brevo respondeu ${status} em "${operation}"`);
  }
}

async function call(apiKey: string, operation: string, path: string, init: RequestInit, okStatuses: number[] = []) {
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (!response.ok && !okStatuses.includes(response.status)) throw new BrevoError(response.status, operation);
}

export function brevoMailer(config: EmailConfig & { apiKey: string }): Mailer {
  return {
    async send(message: EmailMessage) {
      await call(config.apiKey, "enviar e-mail", "/smtp/email", {
        method: "POST",
        body: JSON.stringify({
          sender: config.sender,
          to: [{ email: message.to }],
          replyTo: { email: message.replyTo ?? config.replyTo },
          subject: message.subject,
          htmlContent: message.html,
          textContent: message.text,
          tags: ["site"],
        }),
      });
    },
  };
}

export function brevoContacts(config: EmailConfig & { apiKey: string }): ContactSync {
  const contact = (email: string) => `/contacts/${encodeURIComponent(email)}?identifierType=email_id`;
  return {
    // A origem fica no banco do site (fonte da verdade); no Brevo, só o contato e as listas. Assim não é
    // preciso criar atributos personalizados na conta. Com updateEnabled, as listas pedidas são somadas às
    // que o contato já tem.
    async addConfirmed(email, { lists }) {
      const listIds = lists
        .map((list) => (list === "app" ? config.appListId : config.listId))
        .filter((id): id is number => id !== undefined);
      await call(config.apiKey, "criar contato", "/contacts", {
        method: "POST",
        body: JSON.stringify({
          email,
          updateEnabled: true,
          emailBlacklisted: false,
          ...(listIds.length ? { listIds } : {}),
        }),
      });
    },
    async unsubscribe(email) {
      // 404: o contato nunca chegou ao Brevo (ex.: falha na confirmação); não há o que descadastrar.
      await call(
        config.apiKey,
        "descadastrar contato",
        contact(email),
        { method: "PUT", body: JSON.stringify({ emailBlacklisted: true }) },
        [404],
      );
    },
    async remove(email) {
      await call(config.apiKey, "apagar contato", contact(email), { method: "DELETE" }, [404]);
    },
  };
}
