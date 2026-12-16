import type { ConsentText } from "./consent";
import type { ListId, Subscriber, SubscriberStatus } from "./subscriber";

/**
 * Portas da newsletter, implementadas em `services/` (Payload + Brevo). Os casos de uso só conhecem estas
 * interfaces: trocar de provedor de e-mail não muda nenhuma regra.
 */

export interface SubscriberPatch {
  email?: string;
  status?: SubscriberStatus;
  source?: string;
  lists?: ListId[];
  pendingLists?: ListId[];
  betaTester?: boolean;
  confirmTokenHash?: string | null;
  confirmTokenExpiresAt?: Date | null;
  confirmedAt?: Date | null;
  unsubscribedAt?: Date | null;
  lastEmailAt?: Date | null;
}

export interface NewConsent {
  subscriberId: string;
  consent: ConsentText;
  ipHash: string;
  userAgent: string;
}

export interface SubscriberRepository {
  findByEmail(email: string): Promise<Subscriber | null>;
  findById(id: string): Promise<Subscriber | null>;
  findByConfirmTokenHash(hash: string): Promise<Subscriber | null>;
  create(data: SubscriberPatch & { email: string; source: string; status: SubscriberStatus }): Promise<Subscriber>;
  update(id: string, patch: SubscriberPatch): Promise<Subscriber>;
  /** Registro de consentimento: só inserção, nunca alterado. */
  addConsent(consent: NewConsent): Promise<void>;
  /** Consentimentos desde a data, de uma origem (IP com hash) ou, com `null`, do site inteiro. */
  countConsentsSince(ipHash: string | null, since: Date): Promise<number>;
  /** Descadastrados antes da data e pendentes criados antes da data (para a retenção). */
  listExpired(before: Date): Promise<Subscriber[]>;
}

export interface EmailMessage {
  to: string;
  /** Responder para (padrão: o e-mail de contato da marca). O contato usa o e-mail de quem escreveu. */
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}

export interface Mailer {
  send(message: EmailMessage): Promise<void>;
}

/** Contatos no provedor de e-mail (de onde saem as cartas semanais). */
export interface ContactSync {
  /** Inclui o contato nas listas do provedor correspondentes (as outras listas dele não mudam). */
  addConfirmed(email: string, attributes: { source: string; lists: ListId[] }): Promise<void>;
  /** Para de enviar (descadastro). */
  unsubscribe(email: string): Promise<void>;
  /** Apaga o contato do provedor (exclusão de dados). */
  remove(email: string): Promise<void>;
}

export interface NewsletterLinks {
  confirm(token: string): string;
  unsubscribe(token: string): string;
  download(token: string): string;
  deleteData(token: string): string;
}

/** Tudo de que os casos de uso precisam. Montado em `app/` (raiz de composição). */
export interface NewsletterDeps {
  enabled: boolean;
  subscribers: SubscriberRepository;
  mailer: Mailer;
  contacts: ContactSync;
  links: NewsletterLinks;
  secret: string;
  now: () => Date;
  log: (message: string, error?: unknown) => void;
}
