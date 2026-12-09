import type { ContactMessage } from "./contact";

/** Portas do contato, implementadas em `services/` (Payload + Brevo). */

export interface StoredContact extends ContactMessage {
  ipHash: string;
}

export interface ContactRepository {
  save(message: StoredContact): Promise<void>;
  countSince(ipHash: string, since: Date): Promise<number>;
  /** Apaga as mensagens criadas antes da data (retenção). Devolve quantas apagou. */
  deleteOlderThan(before: Date): Promise<number>;
}

export interface ContactEmail {
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
}

export interface ContactNotifier {
  send(email: ContactEmail): Promise<void>;
}

export interface ContactDeps {
  messages: ContactRepository;
  /** Ausente quando o envio de e-mail está desligado: a mensagem fica só no painel. */
  notifier?: ContactNotifier;
  /** Quem recebe o aviso de mensagem nova (e-mail público de contato da marca). */
  inbox: string;
  secret: string;
  now: () => Date;
  log: (message: string, error?: unknown) => void;
}
