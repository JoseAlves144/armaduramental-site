import type { ContactSync, Mailer, SubscriberRepository } from "@/features/newsletter";
import type { EmailConfig } from "@/lib/email/config";
import { brevoContacts, brevoMailer } from "./email/brevo";
import { consoleContacts, consoleMailer } from "./email/console";
import { payloadSubscriberRepository } from "./payload/newsletter";

export interface NewsletterServices {
  enabled: boolean;
  subscribers: SubscriberRepository;
  mailer: Mailer;
  contacts: ContactSync;
}

const closed: Mailer & ContactSync = {
  send: async () => {
    throw new Error("Envio de e-mail desligado");
  },
  addConfirmed: async () => {},
  unsubscribe: async () => {},
  remove: async () => {},
};

/** Escolhe o envio conforme a configuração: Brevo (produção), terminal (local/CI) ou desligado. */
export function newsletterServices(config: EmailConfig): NewsletterServices {
  if (config.transport === "brevo" && config.apiKey) {
    const withKey = { ...config, apiKey: config.apiKey };
    return {
      enabled: true,
      subscribers: payloadSubscriberRepository,
      mailer: brevoMailer(withKey),
      contacts: brevoContacts(withKey),
    };
  }
  if (config.transport === "console") {
    return {
      enabled: true,
      subscribers: payloadSubscriberRepository,
      mailer: consoleMailer,
      contacts: consoleContacts,
    };
  }
  return { enabled: false, subscribers: payloadSubscriberRepository, mailer: closed, contacts: closed };
}
