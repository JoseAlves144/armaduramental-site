import type { ContactDeps } from "@/features/contact";
import { resolvePayloadSecret } from "@/lib/cms/env";
import { legal } from "@/lib/site/legal";
import { contactServices } from "@/services";
import { emailConfig } from "../_newsletter/deps";

/** Raiz de composição do contato: banco, aviso por e-mail (mesmo envio da newsletter) e caixa de entrada. */
const services = contactServices(emailConfig);

export function contactDeps(): ContactDeps {
  return {
    ...services,
    inbox: legal.contactEmail,
    secret: resolvePayloadSecret(process.env),
    now: () => new Date(),
    log: (message, error) => console.error(`[contato] ${message}`, error instanceof Error ? error.message : error),
  };
}
