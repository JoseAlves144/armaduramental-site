import type { ContactSync, Mailer } from "@/features/newsletter";

/**
 * Envio de mentira para o computador local e o CI: imprime o e-mail no terminal (com os links) em vez de
 * enviar. Permite testar inscrição, confirmação, saída e exclusão sem conta no provedor.
 * Nunca é usado na Vercel (ver lib/email/config.ts).
 */
export const consoleMailer: Mailer = {
  async send(message) {
    console.info(`\n[e-mail de teste] Para: ${message.to}\nAssunto: ${message.subject}\n\n${message.text}\n`);
  },
};

export const consoleContacts: ContactSync = {
  async addConfirmed(email, { source, lists }) {
    console.info(`[provedor de teste] contato confirmado: ${email} (origem: ${source}; listas: ${lists.join(", ")})`);
  },
  async unsubscribe(email) {
    console.info(`[provedor de teste] contato descadastrado: ${email}`);
  },
  async remove(email) {
    console.info(`[provedor de teste] contato apagado: ${email}`);
  },
};
