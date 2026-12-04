# 03 · Wireframes (baixa fidelidade)

> versão: v1 · status: PROPOSTA · 2026-12-04
> Desktop mostrado; no celular tudo empilha em 1 coluna na ordem listada. Prévia visual da Home em
> `preview/design-system.html` (abrir no navegador).
> Regra de composição: **uma ideia por dobra** e muito espaço vazio. Nenhuma seção tem mais de 1 botão
> dourado.

## Home

```
┌──────────────────────────────────────────────────────────────────────────┐
│ [brasão] ARMADURA MENTAL   Blog Biblioteca Vídeos Aplicativo Sobre  🔍 [Protocolo gratuito] │
├──────────────────────────────────────────────────────────────────────────┤
│ HERO (fundo Night, brasão grande em 6% à direita)                       │
│   A motivação acaba.                                                    │
│   A disciplina permanece.            ← "permanece" é a única palavra dourada │
│   Ciência do comportamento transformada em sistemas práticos.           │
│   [Começar o Protocolo de 30 dias]   Ler os artigos →                   │
│   ▬▬▬▬▬▬▬▬░░░░  barra de progresso fina (assinatura visual dos carrosséis) │
├──────────────────────────────────────────────────────────────────────────┤
│ MISSÃO — 3 colunas: Método · Sistema · Progresso visível (1 frase cada) │
├──────────────────────────────────────────────────────────────────────────┤
│ ÚLTIMOS ARTIGOS — 1 destaque grande + 2 menores    [Ver todos →]        │
├──────────────────────────────────────────────────────────────────────────┤
│ CATEGORIAS — chips com etiqueta de atributo (INT +, FOR +…)             │
├──────────────────────────────────────────────────────────────────────────┤
│ LIVROS — faixa horizontal de capas (rolagem com snap)                   │
├──────────────────────────────────────────────────────────────────────────┤
│ VÍDEOS — 1 vídeo (thumbnail estática; player só carrega no clique)      │
├──────────────────────────────────────────────────────────────────────────┤
│ APLICATIVO — mockup do celular + 3 recursos + [Entrar na lista]         │
├──────────────────────────────────────────────────────────────────────────┤
│ NEWSLETTER — "Uma carta por semana. Um sistema por carta."  [e-mail][→] │
├──────────────────────────────────────────────────────────────────────────┤
│ COMUNIDADE — #ForjaDiaria, desafio atual, contador de participantes     │
├──────────────────────────────────────────────────────────────────────────┤
│ DEPOIMENTOS — oculto até existir o 1º depoimento real (nunca inventado) │
├──────────────────────────────────────────────────────────────────────────┤
│ CTA FINAL — "Comece hoje. Um dia mínimo já conta." [Protocolo gratuito] │
├──────────────────────────────────────────────────────────────────────────┤
│ RODAPÉ — 4 colunas + newsletter curta + assinatura + redes + legal      │
└──────────────────────────────────────────────────────────────────────────┘
```

## Artigo

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Início › Blog › Hábitos                                                 │
│ [HÁBITOS · DISCIPLINA +]                                                │
│ Quanto tempo leva para formar um hábito?                     (Sora 700)  │
│ O que o estudo dos 66 dias realmente mostra                             │
│ [Autor — ver D7] · 07 dez 2026 · 9 min de leitura · Atualizado em …     │
│ [ imagem de capa 16:9 ]                                                 │
├───────────────┬──────────────────────────────────────────┬──────────────┤
│ ÍNDICE        │ Resposta curta (caixa Midnight)          │ (vazio:      │
│ (fixo, gerado │ Texto em coluna de ~68 caracteres         │  ar)         │
│ dos H2/H3,    │ ▸ bloco Referência científica (fonte)     │              │
│ seção atual   │ ▸ bloco "Na prática: missão de hoje"      │              │
│ em dourado)   │ ▸ bloco CTA do app (no máx. 1 por artigo) │              │
│               │ FAQ (acordeão, vira FAQPage no JSON-LD)   │              │
├───────────────┴──────────────────────────────────────────┴──────────────┤
│ Compartilhar: copiar link · WhatsApp · X · LinkedIn (links simples, sem SDK) │
│ Autor (caixa curta) · Livros citados · Vídeo relacionado                │
│ Newsletter inline · 3 artigos relacionados · Comentários (desligado)    │
└──────────────────────────────────────────────────────────────────────────┘
```

No celular o índice vira um botão "Neste artigo" que abre uma folha inferior, e a barra de progresso de
leitura fica no topo.

## Livro (`/biblioteca/[slug]`)

```
[capa]  Hábitos Atômicos — James Clear (2018) · Edição BR: Alta Books
        Para quem: quem recomeça toda segunda-feira
        Nota pessoal: ★★★★☆ + 1 parágrafo
──────────────────────────────────────────
Resumo (3 parágrafos) · Principais ensinamentos (5 itens numerados)
Cuidados / críticas (honestidade intelectual: ex. Mindset, Por que nós dormimos)
Relacionados: artigos · vídeos · "No app: atributo Disciplina, missão X"
Avaliações dos leitores (estrutura, desligada) · [Comprar] link de afiliado sinalizado
```

## Aplicativo (`/aplicativo`)

```
Hero: "Sua disciplina, visível." + mockup + [Google Play] (desativado até a publicação) [Lista de espera]
Objetivos (3) → Recursos (grade de 6: atributos, níveis, jornada, troféus, arena, área privada)
Gamificação explicada com a ciência (E4 monitoramento, E5 gamificação "efeito positivo, não mágico")
Capturas de tela (carrossel com snap; vem das screenshots Roborazzi do app)
Roadmap (Lançado · Em construção · Próximo) · FAQ (privacidade: dados criptografados no aparelho)
```

## Vídeos, Newsletter, Premium, Loja

- **Vídeos:** destaque + grade 3 colunas + filtros por playlist/categoria. Embed do YouTube "leve"
  (thumbnail; o iframe só entra no clique), essencial para o Lighthouse.
- **Newsletter:** promessa em 1 frase, o que você recebe (3 itens), formulário, 3 últimas edições.
- **Premium:** o que terá, lista de interesse. Sem preço até existir produto.
- **Loja:** grade de produtos com estado "em breve"; checkout fora do escopo da fase atual.

## Estados obrigatórios em todas as telas

Carregando (skeleton), vazio (mensagem + próximo passo), erro (texto humano + tentar de novo), 404 com
busca e os 3 artigos mais lidos.
