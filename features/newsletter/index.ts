// API pública do módulo newsletter. Outros pontos do app importam só daqui.
export * from "./domain/consent";
export * from "./domain/edition";
export * from "./domain/form-state";
export * from "./domain/lead-magnet";
export * from "./domain/policy";
export type * from "./domain/ports";
export * from "./domain/subscriber";
export { confirm, subscribe, MESSAGES, type SubscribeInput } from "./application/signup";
export {
  applyRetention,
  authorizeDownload,
  executeDeletion,
  EXIT_MESSAGES,
  requestDeletion,
  unsubscribe,
} from "./application/exit";
export { findNotice, NOTICE_CODES, NOTICES, type Notice } from "./application/notices";
export { NewsletterSignup, type SubmitAction } from "./ui/NewsletterSignup";
export { WaitlistSignup } from "./ui/WaitlistSignup";
export { EmailActionForm } from "./ui/EmailActionForm";
export { EditionList } from "./ui/EditionList";
