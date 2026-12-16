import { type Letter, letterEditionBody, letterEmailHtml, letterEmailText } from "@/features/newsletter/domain/letter";

export type { Letter };

/** E-mail da carta (HTML para colar na Brevo e texto puro para conferência). */
export function letterEmail(letter: Letter, siteUrl: string) {
  return { html: letterEmailHtml(letter, siteUrl), text: letterEmailText(letter, siteUrl) };
}

/** Dados da edição do arquivo do site (coleção newsletter-editions), sem o status. */
export function letterEdition(letter: Letter) {
  const { number, slug, title, excerpt, sentAt } = letter;
  return { number, slug, title, excerpt, sentAt, body: letterEditionBody(letter) };
}

/**
 * As 4 primeiras cartas de domingo (aprovadas em 2026-12-16: envio aos domingos às 8h, assinatura de José Alves).
 * Cada uma resume um artigo já publicado, só com fatos das referências verificadas (lib/references/verified.ts).
 *
 * Uso: `npm run cartas` gera o HTML de cada carta (out/cartas/) para colar na campanha da Brevo; a migração
 * 20261216_100000_cartas_iniciais grava as edições como RASCUNHO no arquivo do site (publicar depois do envio).
 */
export const letters: Letter[] = [
  {
    number: 1,
    slug: "o-dia-que-nao-conta",
    title: "O dia que não conta",
    preheader: "Falhar um dia não desfaz um hábito. O que desfaz é o que vem depois.",
    excerpt:
      "Por que um dia perdido não apaga um hábito, o que o estudo dos 66 dias mostrou e a regra simples para o dia ruim: não falhar duas vezes seguidas.",
    sentAt: "2026-12-20T11:00:00.000Z",
    blocks: [
      {
        p: "Esta é a primeira carta de domingo da Armadura Mental. Toda semana, um método de hábito, foco ou estudo, com a fonte e com uma ação para fazer hoje. Leitura de cinco minutos.",
      },
      { p: "Começo pelo dia que mais derruba planos: o dia em que você não fez." },
      { h2: "O que a pesquisa mostrou" },
      {
        p: "Em 2010, Phillippa Lally e colegas da University College London acompanharam 96 voluntários criando um hábito novo ligado a comer, beber ou se exercitar, repetido todo dia no mesmo contexto. O tempo típico até o comportamento ficar automático foi de **66 dias**, com uma variação enorme: de 18 a 254 dias.",
      },
      {
        p: "E um detalhe que quase ninguém comenta: **perder um dia isolado não atrapalhou** a formação do hábito. O que pesa é a repetição ao longo das semanas, não a sequência perfeita.",
      },
      { h2: "Por que o dia ruim parece o fim" },
      {
        p: "Quem pensa em sequência trata a falha como prova: “de novo, não consegui”. É aí que um dia vira uma semana. O problema raramente é o dia perdido. É o segundo.",
      },
      { h2: "A regra para o dia ruim" },
      {
        ul: [
          "**Defina o dia mínimo** de cada hábito: a menor versão que ainda conta. Uma página, cinco minutos, uma série.",
          "**Não falhe duas vezes seguidas.** Perdeu hoje? Amanhã é dia mínimo, sem negociação.",
          "**Registre a volta, não só a sequência.** Voltar depois de uma falha é o que mantém o hábito de pé.",
        ],
      },
    ],
    action: [
      "Escolha um hábito que você quer manter em 2027.",
      "Escreva o dia mínimo dele em uma linha.",
      "Cole essa linha onde você vai ver amanhã de manhã.",
    ],
    article: { href: "/blog/habitos/quanto-tempo-leva-para-formar-um-habito", label: "Ler o artigo sobre os 66 dias" },
  },
  {
    number: 2,
    slug: "antes-de-janeiro-troque-a-resolucao-por-um-sistema",
    title: "Antes de janeiro: troque a resolução por um sistema",
    preheader: "A vontade de recomeçar em janeiro é real. O que falta é o plano para fevereiro.",
    excerpt:
      "O efeito recomeço explica a vontade de mudar no ano-novo. Veja por que ela não basta e como transformar a resolução em até três hábitos com gatilho e dia mínimo.",
    sentAt: "2026-12-27T11:00:00.000Z",
    blocks: [
      {
        p: "Faltam poucos dias para o ano virar, e a vontade de mudar já apareceu. Isso não é ingenuidade: tem nome e foi medido.",
      },
      { h2: "O efeito recomeço" },
      {
        p: "Em 2014, pesquisadores da Wharton School (Dai, Milkman e Riis) mostraram, com dados do mundo real, que as buscas por “dieta”, as idas à academia e os compromissos com metas aumentam logo depois de **datas marcantes**: começo de ano, de mês, de semana, aniversários.",
      },
      {
        p: "A data separa o “eu antigo” do “eu novo” e faz a gente olhar a vida de longe. Isso ajuda a começar. Não garante continuar: por isso tanta resolução acaba em fevereiro.",
      },
      { h2: "Por que a resolução falha" },
      {
        ul: [
          "**É um resultado, não um comportamento.** “Ler mais” não diz o que fazer amanhã às 7h.",
          "**É pensada para o dia bom.** Uma hora de treino cabe em 2 de janeiro; não cabe na semana de prazo apertado.",
          "**Não tem registro.** Sem ver o progresso, só a motivação sustenta o esforço.",
        ],
      },
      { h2: "O que fazer no lugar" },
      {
        p: "Use a energia de janeiro para montar um sistema pequeno: **até três hábitos**, cada um com um **gatilho** (“quando… então…”) e um **dia mínimo**. É o que continua quando a motivação passa.",
      },
    ],
    action: [
      "Escreva a resolução que você pensa em fazer para 2027.",
      "Transforme-a em até três comportamentos concretos.",
      "Para cada um, escreva o dia mínimo. O gatilho fica para a carta de domingo que vem.",
    ],
    article: { href: "/blog/disciplina/por-que-as-resolucoes-de-ano-novo-falham", label: "Ler o artigo completo" },
  },
  {
    number: 3,
    slug: "quando-entao-a-frase-que-tira-o-habito-da-intencao",
    title: "“Quando… então…”: a frase que tira o hábito da intenção",
    preheader: "Um formato de plano com efeito médio a grande em 94 testes. Cabe em uma linha.",
    excerpt:
      "Intenções de implementação, o método “quando… então…”, tiveram efeito médio a grande numa meta-análise de 94 testes. Veja como escrever os gatilhos dos seus hábitos.",
    sentAt: "2027-01-03T11:00:00.000Z",
    blocks: [
      {
        p: "Primeira carta de 2027. Se você fez a ação da semana passada, já tem até três hábitos com dia mínimo. Falta dizer **quando** cada um acontece.",
      },
      { h2: "O que é" },
      {
        p: "O psicólogo Peter Gollwitzer chamou de _intenção de implementação_ um plano no formato: **“quando [situação], então [ação]”**. Por exemplo: “quando eu terminar o café da manhã, então leio 10 páginas”.",
      },
      { h2: "O que os estudos mostram" },
      {
        p: "Em 2006, Gollwitzer e Sheeran reuniram 94 testes com mais de 8 mil participantes. Quem fez planos nesse formato teve mais chance de cumprir a meta, com efeito de tamanho **médio a grande**, um resultado forte para a psicologia.",
      },
      {
        p: "A explicação: a situação vira o lembrete. Você não precisa decidir de novo todo dia; quando o gatilho aparece, a ação já está escolhida.",
      },
      { h2: "Como escrever um bom gatilho" },
      {
        ul: [
          "**Use algo que já acontece todo dia:** acordar, o café, chegar em casa, escovar os dentes.",
          "**Seja específico:** “depois do almoço” é melhor que “à tarde”.",
          "**Prenda o dia mínimo ao gatilho:** a ação do plano é a versão que cabe no dia ruim.",
        ],
      },
    ],
    action: [
      "Para cada hábito, escreva: “quando [situação], então [ação]”.",
      "Confira se o gatilho acontece todos os dias.",
      "Leia os planos em voz alta uma vez. Amanhã, é só seguir.",
    ],
    article: {
      href: "/blog/psicologia/intencoes-de-implementacao-metodo-quando-entao",
      label: "Ler o artigo completo",
    },
  },
  {
    number: 4,
    slug: "o-que-voce-registra-voce-ve",
    title: "O que você registra, você vê",
    preheader: "Uma meta-análise de 138 estudos: acompanhar o progresso aumenta a chance de chegar lá.",
    excerpt:
      "Monitorar o progresso aumenta a chance de atingir metas, segundo uma meta-análise de 138 estudos, e o efeito foi maior quando o registro era físico ou público.",
    sentAt: "2027-01-10T11:00:00.000Z",
    blocks: [
      {
        p: "Você já tem os hábitos, o dia mínimo e o gatilho. A peça que falta é ver o caminho: o registro.",
      },
      { h2: "O que a pesquisa mostrou" },
      {
        p: "Em 2016, Benjamin Harkin e colegas analisaram 138 estudos, com quase 20 mil participantes. Conclusão: **monitorar o progresso aumenta a chance de atingir metas**. E o efeito foi maior quando o progresso era **registrado fisicamente** (no papel, por exemplo) ou **tornado público**.",
      },
      { h2: "Por que funciona" },
      {
        p: "O registro transforma uma sensação (“acho que estou indo bem”) em informação. Você vê a sequência, vê a falha e vê a volta depois da falha, que é exatamente o que forma o hábito.",
      },
      { h2: "Como registrar sem virar trabalho" },
      {
        ul: [
          "**Um sinal por dia:** um X no calendário, um risco na planilha. Leva cinco segundos.",
          "**No mesmo lugar e na mesma hora:** perto do gatilho do hábito ou antes de dormir.",
          "**O dia mínimo conta.** Marque igual. A constância é o que você está medindo.",
          "**Se quiser, torne público:** contar para alguém aumentou o efeito nos estudos.",
        ],
      },
    ],
    action: [
      "Escolha onde vai registrar: papel, planilha ou app.",
      "Marque o dia de hoje para cada hábito, inclusive os dias mínimos.",
      "Combine com você mesmo um horário fixo para marcar.",
    ],
    article: { href: "/blog/disciplina/registrar-habitos-funciona", label: "Ler o artigo completo" },
  },
];
