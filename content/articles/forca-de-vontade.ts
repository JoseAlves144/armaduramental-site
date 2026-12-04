import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Pauta 14/12/2026 · fontes E8 (Hagger et al., 2016: resumo conferido em 2026-12-04 — 23 laboratórios,
 * 2.141 participantes, efeito pequeno), E2 (sem citar tamanho de efeito) e E1 (contexto estável).
 */
export const articleForcaDeVontade: SeedArticle = {
  slug: "forca-de-vontade-acaba",
  title: "Força de vontade acaba? O que a ciência revisou sobre autocontrole",
  excerpt:
    "A ideia de que o autocontrole funciona como uma bateria não se sustentou bem quando 23 laboratórios repetiram o mesmo experimento. O que isso muda na forma de construir hábitos.",
  category: "psicologia",
  tags: ["autocontrole", "estudos"],
  publishedAt: "2026-12-14T09:00:00.000Z",
  coverMotif: "battery",
  references: ["E8", "E2", "E1"],
  seo: {
    title: "Força de vontade acaba? O que a ciência revisou",
    description:
      "A teoria da força de vontade como bateria não se replicou bem em 23 laboratórios. Entenda o que a ciência revisou e por que sistemas vencem o esforço.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "A ideia de que o autocontrole se esgota como uma bateria foi testada por 23 laboratórios ao mesmo tempo, com mais de 2 mil participantes, e o efeito encontrado foi pequeno. Em vez de racionar força de vontade, vale depender menos dela: decidir antes e repetir no mesmo contexto.",
    }),
    p(
      "Talvez você já tenha ouvido que força de vontade é como um músculo que cansa, ou como uma bateria que descarrega ao longo do dia. A imagem é intuitiva: resistiu ao doce de manhã, então à noite não sobra energia para treinar. Durante anos, essa ideia foi tratada como fato. A ciência a revisou, e o resultado ensina algo importante sobre disciplina.",
    ),
    h2("A teoria da bateria"),
    p(
      "O modelo ficou conhecido como **esgotamento do ego**. Nele, o autocontrole é um recurso limitado: depois de um esforço inicial de controle, a pessoa teria menos capacidade para a tarefa seguinte. Os experimentos clássicos seguiam esse roteiro em duas etapas: primeiro uma tarefa cansativa de autocontrole, depois uma segunda tarefa para medir se o desempenho caía.",
    ),
    p(
      "Uma primeira meta-análise, que reúne vários estudos, encontrou um efeito de tamanho médio. Análises posteriores começaram a questionar esse tamanho, e até a existência do efeito, e identificaram possíveis vieses nos estudos reunidos.",
    ),
    h2("O teste com 23 laboratórios"),
    p(
      "Para resolver a dúvida, pesquisadores organizaram uma replicação registrada antes da coleta, publicada em 2016 na _Perspectives on Psychological Science_. Vinte e três laboratórios rodaram o mesmo protocolo padronizado, com 2.141 participantes no total. Registrar o plano antes impede que a análise seja ajustada depois para achar o resultado desejado.",
    ),
    block("reference", {
      reference: "E8",
      finding:
        "Na replicação com 23 laboratórios e 2.141 participantes, o efeito de esgotamento do autocontrole foi pequeno, bem menor do que o sugerido pelos primeiros estudos.",
    }),
    h3("O que isso significa, e o que não significa"),
    p(
      "Não significa que cansaço não existe. Dormir mal, ter fome ou passar o dia tomando decisões difíceis afeta qualquer pessoa. O que perdeu força foi a versão simples da teoria: a de que existe um estoque fixo de força de vontade que cada pequena resistência gasta de forma previsível. Uma ciência que revisa as próprias ideias é mais confiável, não menos.",
    ),
    h2("Se não é bateria, o que funciona?"),
    p(
      "A lição prática é a mesma, por outro caminho: quem depende de força de vontade a cada decisão está sempre a uma noite mal dormida de falhar. O mais seguro é precisar menos dela.",
    ),
    h3("Decida antes, não na hora"),
    p(
      "Planos do tipo “quando acontecer X, eu faço Y” têm efeito consistente em dezenas de estudos. Eles transferem a decisão para um momento calmo e deixam para a hora só a execução.",
    ),
    block("reference", {
      reference: "E2",
      finding:
        "Intenções de implementação, planos no formato “quando… então…”, aumentam a chance de executar uma meta, em resultados consistentes ao longo de muitos estudos.",
    }),
    h3("Repita no mesmo contexto"),
    p(
      "Hábito é justamente o comportamento que dispensa decisão. No estudo da University College London sobre formação de hábitos, cada pessoa repetia o comportamento no mesmo contexto (por exemplo, depois do café da manhã), e o automatismo foi crescendo com a repetição. Quanto mais automático, menos esforço.",
    ),
    h3("Diminua o tamanho, não a frequência"),
    p(
      "No dia ruim, o problema raramente é o hábito inteiro: é começar. Um **dia mínimo**, a menor versão que ainda conta, mantém a repetição viva sem exigir a energia que você não tem.",
    ),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escolha o momento do dia em que você mais costuma falhar." },
        { id: blockId(), text: "Escreva um plano: “quando ___ acontecer, eu ___”." },
        { id: blockId(), text: "Tire uma decisão do caminho: deixe a roupa de treino, o livro ou a garrafa à vista." },
      ],
    }),
    block("appCta", {
      title: "Menos decisão, mais registro",
      text: "No app, cada hábito vira uma missão diária com dia mínimo. Você decide uma vez e só registra. Os atributos mostram o resultado da constância, não do esforço de um dia.",
    }),
    h2("Resumo"),
    ul([
      "A teoria da força de vontade como bateria não se sustentou bem em uma replicação com 23 laboratórios.",
      "Cansaço existe, mas não segue um estoque fixo e previsível.",
      "A saída é depender menos de força de vontade: planos “quando… então…”, contexto estável e dia mínimo.",
    ]),
  ),
  faq: [
    {
      question: "Força de vontade é um recurso limitado?",
      answer:
        "A versão simples dessa ideia, a de um estoque que se esgota, não se sustentou bem: numa replicação com 23 laboratórios, o efeito foi pequeno.",
    },
    {
      question: "Então por que sinto que não consigo me controlar à noite?",
      answer:
        "Cansaço, sono e fome afetam o comportamento. O ponto é não depender de decidir na hora: planeje antes e reduza o hábito ao dia mínimo nos dias difíceis.",
    },
    {
      question: "O que funciona melhor do que força de vontade?",
      answer:
        "Planos no formato “quando… então…”, repetir o hábito no mesmo contexto e remover decisões do caminho. Com o tempo, o comportamento fica automático.",
    },
  ],
};
