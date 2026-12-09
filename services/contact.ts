import type { ContactNotifier, ContactRepository } from "@/features/contact/domain/ports";
import type { EmailConfig } from "@/lib/email/config";
import { brevoMailer } from "./email/brevo";
import { consoleMailer } from "./email/console";
import { payloadContactRepository } from "./payload/contact";

export interface ContactServices {
  messages: ContactRepository;
  /** Sem envio configurado (prévias), a mensagem fica só no painel. */
  notifier?: ContactNotifier;
}

/** Mesmo envio da newsletter: Brevo (produção), terminal (local/CI) ou nenhum. */
export function contactServices(config: EmailConfig): ContactServices {
  if (config.transport === "brevo" && config.apiKey) {
    return { messages: payloadContactRepository, notifier: brevoMailer({ ...config, apiKey: config.apiKey }) };
  }
  if (config.transport === "console") return { messages: payloadContactRepository, notifier: consoleMailer };
  return { messages: payloadContactRepository };
}
