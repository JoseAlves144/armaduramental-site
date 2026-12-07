# features/books

Módulo de feature (ver docs/01-ARQUITETURA.md §4). Estrutura ao ser implementado:

- `domain/` tipos e regras puras, sem Next.js nem Payload (testáveis com Vitest)
- `application/` casos de uso que dependem das interfaces do domínio
- `ui/` componentes da feature (Server Components por padrão)
- `index.ts` API pública do módulo: outros módulos importam só daqui

Status: S4 (Biblioteca). Coleção `books` no Payload (cms/collections/Books.ts), adaptador em services/payload/books.ts,
páginas em app/(site)/biblioteca e prévia em app/(site)/previa/livros. A estante da Home vem do painel.
