# features/contact

Contato do site (S-39): formulário em `/contato`, mensagens salvas no painel ("Mensagens de contato") e aviso
por e-mail para o endereço público da marca (CONTACT_EMAIL, padrão em lib/site/legal.ts).

- `domain/` validação (`parseContact`), assuntos, limites e retenção (12 meses)
- `application/` `sendContactMessage` (campo-isca, limite por origem, salva e avisa) e `applyContactRetention`
- `ui/` `ContactForm` (HTML do servidor, sem JavaScript próprio)

Nunca envia e-mail para o endereço digitado: o formulário não pode ser usado para mandar mensagens a terceiros.
