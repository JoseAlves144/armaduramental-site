# S6 · Ferramentas + Arquivo da carta — entrega

> 2026-12-12 · decisões aprovadas: ferramenta A (aberta, sem e-mail), arquivo da carta A (agora),
> busca B (adiada até 10+ artigos), cores do app B (adiadas). RSS já existia desde a S2.

## 1. O que entrou

| Item | Entrega                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S-43 | **Calculadora de 66 dias** (`/ferramentas/66-dias`, feature `tools`): formulário GET sem JavaScript; dia 66 (mediana), faixa do estudo (18 a 254 dias), marcos 7/21/30/66, calendário de 66 dias para imprimir (cabeçalho, rodapé e formulário somem na impressão) e arquivo de agenda `.ics` com lembretes às 9h. Nada é salvo; o `.ics` responde `no-store`. JSON-LD `WebApplication` (grátis) + `FAQPage`. |
| —    | `/ferramentas` (índice). Ligações: rodapé, Home, `/comece`, fim do artigo dos 66 dias (`toolForArticle`), sitemap.                                                                                                                                                                                                                                                                                            |
| S-45 | **Arquivo da carta**: coleção "Edições da carta" (rascunho/publicação, editor simples), `/newsletter/edicoes` e `/newsletter/edicoes/[slug]` (texto com o renderizador dos artigos, carta anterior/próxima, inscrição com origem `carta:<slug>`). "Últimas cartas" na página `/newsletter` e entradas no sitemap só quando houver edição publicada; sem edições, o índice fica `noindex`.                     |
| —    | Carta de exemplo só em banco local/CI (`scripts/seed.ts` pula banco remoto).                                                                                                                                                                                                                                                                                                                                  |

## 2. Verificações

- 267 testes unitários; 135 de navegador (computador e celular), 22 deles novos; lint, tipos e formatação OK.
- axe (WCAG 2.2 AA): zero violações nas páginas novas. JavaScript: 155,6 KB (limite 160 KB).
- Fora do escopo: busca (S-42) e geração do `Color.kt` (S-41), adiadas por decisão.
