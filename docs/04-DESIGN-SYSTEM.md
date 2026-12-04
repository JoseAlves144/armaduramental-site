# 04 · Design System — "Forja"

> versão: v1 · status: PROPOSTA · 2026-12-04
> Fonte de verdade das cores: app Android `core/designsystem/theme/Color.kt` e
> `ArmaduraMental-Marca/00_Brand/02-IDENTIDADE-VISUAL.md`. Nenhum valor novo foi inventado para a paleta;
> o site só acrescenta o que a web exige (foco, estados, tema claro de leitura).
> Prévia visual: `preview/design-system.html`.

## 1. Tokens: um arquivo, três produtos

`styles/tokens.json` (formato W3C Design Tokens) → script `scripts/build-tokens.ts` gera:

- `styles/tokens.css` (variáveis CSS usadas pelo Tailwind)
- no futuro, `Color.kt`/`AmSpacing.kt` para o app, fechando o ciclo (backlog S-41)

## 2. Cores

| Token       | HEX       | Uso no site                                                              |
| ----------- | --------- | ------------------------------------------------------------------------ |
| `abyss`     | `#06080E` | Fundo do rodapé, base do gradiente                                       |
| `night`     | `#0B0E17` | Fundo principal                                                          |
| `midnight`  | `#121726` | Cartões, caixas de destaque, campos                                      |
| `slate`     | `#1A2035` | Hover de cartão, faixas alternadas                                       |
| `steel`     | `#283050` | Bordas, divisórias                                                       |
| `mist`      | `#8A93B0` | Texto secundário, metadados                                              |
| `ivory`     | `#F2F4FA` | Texto principal                                                          |
| **`gold`**  | `#E8B95A` | **Acento raro:** 1 por seção (palavra-chave, botão primário, item ativo) |
| `gold-deep` | `#6B4E1A` | Acento no tema claro                                                     |
| `aether`    | `#3DD9C1` | Só dados e progresso (barra de leitura, gráficos, contadores)            |
| `arcane`    | `#8B7CF6` | Gamificação (XP, níveis), como no app; uso mínimo no site                |
| `crimson`   | `#FF6B7A` | Erro                                                                     |

Contraste já calculado no documento de identidade: Ivory/Night ≈ 17:1 · Gold/Night ≈ 10:1 ·
Mist/Night ≈ 6:1. Todos passam AA (4,5:1).

**Tema claro de leitura (opcional, por preferência do sistema):** fundo `ivory`, texto `night`, acento
`gold-deep`. O padrão é escuro, como o app e o feed. O claro existe para leitura longa de dia e respeita
`prefers-color-scheme`, sem botão de troca (decisão D6).

**Implementado na S1 com cores semânticas** (`theme` em `styles/tokens.json`): `canvas`, `canvas-deep`,
`surface`, `surface-hover`, `line`, `ink`, `ink-muted`, `accent`, `on-accent`, `data`, `danger`. Cada uma
tem valor escuro e claro; componentes usam só esses nomes, nunca a paleta crua. Os pares de texto de cada
modo têm teste automático de contraste AA (`lib/design-tokens/generate.test.ts`). No claro, o dado
(`aether`) vira `aether-deep` (#14574D), acrescentado à paleta porque o aether original não passa 3:1 sobre
fundo claro.

**Regra do acento (herdada do Instagram):** se tudo brilha, nada é importante. O lint de revisão de PR
confere no máximo um elemento `gold` por seção.

## 3. Tipografia

Mesmas famílias das artes. No site são _self-hosted_ via `next/font`, sem requisição ao Google em tempo de
execução (melhor para LGPD e para o LCP).

| Papel                | Família            | Peso        | Desktop / celular                                     |
| -------------------- | ------------------ | ----------- | ----------------------------------------------------- |
| Display (hero)       | Sora               | 700         | 64 / 40 px · altura de linha 1.05                     |
| H1                   | Sora               | 700         | 48 / 32 px                                            |
| H2                   | Sora               | 600         | 32 / 26 px                                            |
| H3                   | Sora               | 600         | 22 / 20 px                                            |
| Corpo                | Inter              | 400         | 18 / 17 px · altura de linha 1.7 · máx. 68 caracteres |
| UI / rótulo          | Inter              | 500         | 14 px                                                 |
| Etiqueta de atributo | Inter              | 600         | 12 px, caixa alta, espaçamento 0.08em (`INT +`)       |
| Citação / livro      | Cormorant Garamond | 500 itálico | 28 / 22 px                                            |
| Números grandes      | Sora               | 600         | 56+ px, algarismos tabulares                          |

## 4. Espaçamento, grade, raios, sombra

- Escala base 4 px: `1=4 · 2=8 · 3=12 · 4=16 · 6=24 · 8=32 · 12=48 · 16=64 · 24=96 · 32=128`.
- Seções: 96 px (desktop) / 64 px (celular) de respiro vertical.
- Container: 1200 px; coluna de leitura: 680 px.
- Grade: 12 colunas, gutter 24 px; celular 4 colunas, margem 20 px.
- Raios iguais ao app (`Shape.kt`): `xs 8 · sm 12 · md 18 · lg 24 · xl 32`. Botões e campos: `sm`;
  cartões: `md`; mockups e mídia: `lg`.
- Sombra quase ausente; a profundidade vem de borda `steel` + vidro (`GlassCard` do app: preenchimento
  branco 9%→3%, borda 20%→4%).

## 5. Movimento

- Durações: 120 ms (hover), 200 ms (entrada de elemento), 400 ms (barra de progresso).
- Curva: `cubic-bezier(.2,.8,.2,1)`.
- Um só movimento "de marca": a **barra de progresso que se preenche** (hero, leitura do artigo, contador
  do protocolo). Nada de parallax nem carrossel automático.
- `prefers-reduced-motion` desliga tudo (equivalente ao `ReduceMotion.kt` do app).

## 6. Ícones

Traço linear 1.5 px, cantos arredondados, grade 24 px, mesma família visual dos ícones das capas de
destaque do Instagram. Base: **Lucide** (licença ISC), importando só os ícones usados. O brasão e os
ícones de atributo são SVG próprios (exportados do vetor do app `ArmorCrest`).

## 7. Componentes

Os componentes estão documentados num catálogo único, `components/CATALOGO.md` (revisão S1: um arquivo
em vez de um README por componente, mais fácil de manter), com propósito, variantes, estados,
acessibilidade e **equivalente no app**. A vitrine viva é a página interna `/design-system`.

| Componente                                                                         | Variantes                                                                                              | Equivalente no app                          |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| `Button`                                                                           | primary (gold, 1 por seção) · secondary (borda steel) · ghost · link                                   | `AmPrimaryButton`                           |
| `Card`                                                                             | article · book · video · product · feature · glass                                                     | `GlassCard`, `AmSelectableCard`             |
| `Badge`                                                                            | categoria · atributo (`INT +`) · status (novo, em breve, premium)                                      | `AmChip`                                    |
| `Input` / `Textarea` / `Checkbox` (consentimento)                                  | default · foco · erro · desabilitado                                                                   | `AmTextField`, `AmSwitch`                   |
| `Alert`                                                                            | info · sucesso (aether) · aviso (gold) · erro (crimson)                                                | —                                           |
| `ProgressBar`                                                                      | fina (hero/leitura) · com rótulo (protocolo)                                                           | `AnimatedStatBar`                           |
| `SectionHeader`                                                                    | título + subtítulo + link "ver todos"                                                                  | —                                           |
| `Breadcrumb`, `Pagination`, `Tabs`, `Accordion` (FAQ), `Sheet` (índice no celular) | —                                                                                                      | `AmTopAppBar`, `AmNavigationBar` (conceito) |
| `EmptyState`                                                                       | com ação                                                                                               | `AmEmptyState`                              |
| `Crest`                                                                            | marca d'água 6% · assinatura · favicon                                                                 | `ArmorCrest`                                |
| `LiteYouTube`                                                                      | thumbnail → player no clique                                                                           | —                                           |
| `NewsletterForm`                                                                   | inline · rodapé · página cheia                                                                         | —                                           |
| Blocos do editor                                                                   | Referência científica · Resposta curta · Missão de hoje · CTA do app · Livro · Vídeo · Embed Instagram | —                                           |

### Estados obrigatórios

Todo interativo tem: padrão, hover, foco visível (anel `gold` de 2 px com afastamento de 2 px), ativo,
desabilitado, carregando. Alvo mínimo de toque: 44 × 44 px.

## 8. Voz na interface (microtexto)

Mesma voz da marca: calma, direta, sem exclamações. Exemplos:

- Botão: "Começar o protocolo" (não "Quero mudar minha vida!").
- Sucesso newsletter: "Confirme no seu e-mail. Depois disso, a primeira carta chega no domingo."
- Erro: "Não conseguimos enviar agora. Tente de novo em instantes."
- 404: "Esta página não existe. Mas o hábito de hoje continua existindo."
- A lista proibida de `ArmaduraMental-Marca/00_Brand/01-PLATAFORMA-DE-MARCA.md` vale para o site.
