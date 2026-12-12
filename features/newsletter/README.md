# features/newsletter

Módulo de feature (ver docs/01-ARQUITETURA.md §4). Estrutura ao ser implementado:

- `domain/` tipos e regras puras, sem Next.js nem Payload (testáveis com Vitest)
- `application/` casos de uso que dependem das interfaces do domínio
- `ui/` componentes da feature (Server Components por padrão)
- `index.ts` API pública do módulo: outros módulos importam só daqui

Status: reservado. Sprint prevista em docs/07-BACKLOG-E-SPRINTS.md.

S6: arquivo público da carta (`domain/edition.ts`, `ui/EditionList.tsx`). Coleção `newsletter-editions` no painel,
adaptador em services/payload/editions.ts, páginas em app/(site)/newsletter/edicoes.
