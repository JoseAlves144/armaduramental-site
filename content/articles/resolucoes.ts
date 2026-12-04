import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Pauta 21/12/2026 · fontes E3 (Dai, Milkman & Riis, 2014: resumo conferido em 2026-12-04 — três estudos
 * de campo: buscas por "diet" no Google, idas à academia e compromissos com metas), E2 e E1.
 * Sem estatísticas de "% de resoluções que falham": nenhuma está na lista verificada.
 */
export const articleResolucoes: SeedArticle = {
  slug: "por-que-as-resolucoes-de-ano-novo-falham",
  title: "Por que as resoluções de ano-novo falham, e o que fazer no lugar",
  excerpt:
    "Pesquisadores da Wharton chamam de efeito recomeço a força das datas marcantes. Ela explica o pico de janeiro; a falta de sistema explica a queda logo depois.",
  category: "disciplina",
  tags: ["metas", "ano-novo", "estudos"],
  publishedAt: "2026-12-21T09:00:00.000Z",
  coverMotif: "year",
  references: ["E3", "E2", "E1"],
  seo: {
    title: "Por que as resoluções de ano-novo falham (e o que fazer)",
    description:
      "O efeito recomeço explica a motivação de janeiro. Veja por que ela não basta e como trocar a resolução por um sistema de 3 hábitos com dia mínimo.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Datas marcantes, como o ano-novo, aumentam de verdade a vontade de mudar: pesquisadores da Wharton chamam isso de efeito recomeço. Mas vontade não é plano. Resoluções costumam falhar por serem metas grandes sem gatilho, sem versão mínima e sem registro.",
    }),
    p(
      "Todo fim de ano repete a mesma cena: listas de metas, academias cheias em janeiro e, algumas semanas depois, a sensação de que não deu certo de novo. A culpa costuma cair na falta de força de vontade. A ciência sugere outra leitura: a motivação de janeiro é real e útil, mas é o combustível, não o motor.",
    ),
    h2("O efeito recomeço"),
    p(
      "Em 2014, Hengchen Dai, Katherine Milkman e Jason Riis, da Wharton School, publicaram na _Management Science_ três estudos com dados do mundo real. Eles observaram que as buscas no Google pela palavra “dieta” (_diet_), as idas à academia e os compromissos com metas aumentam logo depois de **marcos temporais**: o começo de uma semana, de um mês, de um ano ou de um semestre, um aniversário, um feriado.",
    ),
    block("reference", {
      reference: "E3",
      finding:
        "Marcos temporais, como o início de um ano, de um mês ou de uma semana, aumentam comportamentos de busca por mudança, como pesquisar sobre dieta, ir à academia e assumir compromissos com metas.",
    }),
    p(
      "A explicação proposta pelos autores é que essas datas funcionam como divisórias mentais: separam o “eu antigo”, com suas falhas, do “eu novo”, e nos fazem olhar a vida de forma mais ampla. Por isso janeiro dá vontade de recomeçar.",
    ),
    h2("Por que a vontade não basta"),
    p(
      "O efeito recomeço explica o pico. Ele não garante a continuação. Algumas razões comuns para a queda depois de janeiro:",
    ),
    ul([
      "**A meta é um resultado, não um comportamento.** “Emagrecer” ou “ler mais” não dizem o que fazer amanhã às 7h.",
      "**O plano é dimensionado para o dia bom.** Uma hora de treino cabe no dia 2 de janeiro; não cabe na semana de prazo apertado.",
      "**A primeira falha parece o fim.** Quem pensa em sequência perfeita trata um dia perdido como prova de que não deu certo.",
      "**Não há registro.** Sem ver o progresso, a motivação do início é a única coisa sustentando o esforço.",
    ]),
    h2("O que fazer no lugar"),
    p("A ideia não é desperdiçar a energia de janeiro, e sim usá-la para montar algo que funcione em fevereiro."),
    h3("1. Troque a meta por poucos hábitos"),
    p(
      "Escolha até três comportamentos que levam ao resultado que você quer. Menos frentes, mais chance de repetir. Três é um limite prático: dá para lembrar de cabeça e registrar em segundos.",
    ),
    h3("2. Prenda cada hábito a um gatilho"),
    p(
      "Escreva cada hábito no formato “quando… então…”: “quando eu terminar o café da manhã, então leio 10 páginas”. Esse tipo de plano tem efeito consistente em dezenas de estudos.",
    ),
    block("reference", {
      reference: "E2",
      finding:
        "Planos no formato “quando… então…” (intenções de implementação) aumentam a chance de executar uma meta, de forma consistente em muitos estudos.",
    }),
    h3("3. Defina o dia mínimo"),
    p(
      "Para cada hábito, defina a menor versão que ainda conta: uma página, cinco minutos de caminhada, uma flexão. É o dia mínimo que protege o hábito na semana difícil.",
    ),
    h3("4. Planeje para meses e aceite a falha"),
    p(
      "No estudo da University College London sobre formação de hábitos, o tempo típico até o automatismo foi de 66 dias, com grande variação entre as pessoas, e perder um dia isolado não atrapalhou o processo. Janeiro inteiro é só o começo. E uma falha é informação, não fracasso: a regra é não falhar duas vezes seguidas.",
    ),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escreva a resolução que você costuma fazer e transforme-a em até 3 comportamentos." },
        { id: blockId(), text: "Para cada um, escreva o gatilho: “quando ___, então ___”." },
        {
          id: blockId(),
          text: "Escreva o dia mínimo de cada um. Comece antes de janeiro, se quiser: o melhor marco é o próximo.",
        },
      ],
    }),
    block("appCta", {
      title: "Protocolo 2027 no app",
      text: "Cadastre seus 3 hábitos como missões, com dia mínimo, e acompanhe os 30 primeiros dias na Jornada. Um dia perdido não apaga o que você construiu.",
    }),
    h2("Resumo"),
    p(
      "A motivação de ano-novo é real e tem nome: efeito recomeço. Use-a para montar um sistema pequeno, com poucos hábitos, gatilhos claros, dia mínimo e registro diário. É o sistema que continua quando a motivação de janeiro passa.",
    ),
  ),
  faq: [
    {
      question: "Por que temos vontade de mudar no ano-novo?",
      answer:
        "Datas marcantes funcionam como recomeços mentais. Pesquisadores da Wharton chamaram isso de efeito recomeço e o observaram em buscas sobre dieta, idas à academia e compromissos com metas.",
    },
    {
      question: "Quantas resoluções devo fazer?",
      answer:
        "Prefira poucos comportamentos, até três, em vez de muitas metas. Cada um com gatilho, dia mínimo e registro.",
    },
    {
      question: "Se eu falhar em janeiro, perdi o ano?",
      answer:
        "Não. Falhas isoladas não impedem a formação de um hábito. E qualquer começo de semana ou de mês também funciona como marco para recomeçar.",
    },
  ],
};
