// API pública do módulo contact (S-39). Outros pontos do app importam só daqui.
export * from "./domain/contact";
export type * from "./domain/ports";
export {
  applyContactRetention,
  CONTACT_NOTICE_CODES,
  CONTACT_NOTICES,
  type ContactNoticeCode,
  findContactNotice,
  sendContactMessage,
} from "./application/send";
export { ContactForm } from "./ui/ContactForm";
