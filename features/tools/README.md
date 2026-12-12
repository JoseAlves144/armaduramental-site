# features/tools

Ferramentas gratuitas (S6, doc 02 `/ferramentas`). Páginas em app/(site)/ferramentas.

- `domain/tools.ts` registro das ferramentas (nome, descrição, artigos que mostram a ferramenta no fim)
- `domain/habit-plan.ts` calculadora "66 dias": regras puras sobre o estudo E1 (mediana 66, faixa 18 a 254 dias)
- `domain/calendar-file.ts` arquivo de agenda (.ics) com os marcos 7, 21, 30 e 66
- `ui/` formulário (GET, sem JavaScript) e resultado com calendário para imprimir

Nada é salvo: o plano vive no endereço da página (`?habito=…&inicio=AAAA-MM-DD`).
