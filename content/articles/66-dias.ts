import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Pauta 07/12/2026 · fonte E1 (Lally et al., 2010), números conferidos em 2026-12-04:
 * resumo do artigo (96 voluntários, 82 analisados, 18 a 254 dias, falha isolada sem efeito material) e
 * legenda da figura 2 na Wiley ("median time to reach 95% of asymptote was 66 days").
 */
export const article66Dias: SeedArticle = {
  slug: "quanto-tempo-leva-para-formar-um-habito",
  title: "Quanto tempo leva para formar um hábito? O que o estudo dos 66 dias realmente mostra",
  excerpt:
    "O “21 dias” não vem de nenhuma medição sobre hábitos. Um estudo da University College London encontrou mediana de 66 dias, com variação de 18 a 254. E perder um dia isolado não atrapalhou.",
  category: "habitos",
  tags: ["formacao-de-habitos", "estudos"],
  publishedAt: "2026-12-07T09:00:00.000Z",
  coverMotif: "curve",
  references: ["E1"],
  seo: {
    title: "Quanto tempo leva para formar um hábito? Estudo dos 66 dias",
    description:
      "Não são 21 dias. O estudo da UCL encontrou mediana de 66 dias, de 18 a 254. Veja o que isso muda no seu plano e por que falhar um dia não zera nada.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "No estudo mais citado sobre o tema, o tempo típico até um hábito ficar automático foi de 66 dias, mas variou de 18 a 254 dias entre as pessoas. Perder um dia isolado não comprometeu o processo. Planeje meses, não semanas.",
    }),
    p(
      "Quase todo mundo já ouviu que um hábito se forma em 21 dias. É um número redondo, cabe num desafio e promete um fim próximo. O problema é que ele não sai de nenhuma pesquisa que tenha medido a formação de hábitos. Quando alguém finalmente mediu, o resultado foi outro, e bem mais útil.",
    ),
    h2("O que o estudo fez"),
    p(
      "Pesquisadores da University College London, liderados pela psicóloga Phillippa Lally, publicaram em 2010 um estudo no _European Journal of Social Psychology_. Eles pediram a 96 voluntários que escolhessem um comportamento novo ligado a comer, beber ou se exercitar, e que o repetissem todos os dias no mesmo contexto: por exemplo, beber um copo de água depois do café da manhã.",
    ),
    p(
      "Durante 12 semanas, cada pessoa registrou diariamente se tinha feito o comportamento e respondeu a um questionário sobre o quanto ele já saía no automático. Dos 96 participantes, 82 forneceram dados suficientes para a análise.",
    ),
    block("reference", {
      reference: "E1",
      finding:
        "O tempo até o comportamento atingir 95% do seu nível máximo de automatismo teve mediana de 66 dias e variou de 18 a 254 dias. Deixar de fazer o comportamento em uma oportunidade não afetou de forma relevante a formação do hábito.",
    }),
    h2("O que os números realmente dizem"),
    h3("66 dias é o meio do caminho, não um prazo"),
    p(
      "Os 66 dias são a **mediana**: metade das pessoas chegou ao automatismo antes disso, metade depois. Não é uma garantia individual. Para alguns participantes, o comportamento ficou automático em menos de três semanas; para outros, os pesquisadores estimaram que levaria mais de oito meses.",
    ),
    h3("A curva sobe rápido no começo e depois achata"),
    p(
      "O automatismo não cresceu em linha reta. Ele subiu mais depressa nas primeiras repetições e depois foi se estabilizando, como uma curva que se aproxima de um teto. Na prática, isso explica uma sensação comum: as primeiras semanas parecem render muito, e depois o progresso fica quase invisível, justamente quando muita gente desiste.",
    ),
    h3("Falhar um dia não zerou nada"),
    p(
      "Esse é o achado que mais muda o jeito de construir hábitos. Perder uma oportunidade isolada de repetir o comportamento não comprometeu o processo. O hábito não é uma sequência frágil que quebra no primeiro erro. O que atrapalha é transformar uma falha em várias seguidas.",
    ),
    h2("Os limites do estudo"),
    p(
      "Honestidade com a fonte faz parte do método. A amostra foi pequena, os comportamentos eram simples e o automatismo foi medido pelo relato dos próprios participantes. O modelo matemático se ajustou bem para só parte das pessoas. Ou seja: o estudo é um ótimo retrato da ordem de grandeza (meses, não dias) e da variação entre pessoas, mas não um cronômetro preciso para o seu hábito.",
    ),
    h2("Como usar isso no seu plano"),
    ul([
      "**Planeje em meses.** Pense no primeiro trimestre do hábito, não nos primeiros 21 dias. Se ficar automático antes, ótimo.",
      "**Repita no mesmo contexto.** O estudo prendia cada comportamento a um momento fixo do dia. Escolha um gatilho que já existe na sua rotina.",
      "**Defina um dia mínimo.** A menor versão do hábito que ainda conta. É ela que impede o dia ruim de virar sequência.",
      "**Nunca falhe duas vezes seguidas.** Uma falha é dado; duas viram tendência.",
      "**Registre todo dia.** O automatismo cresce sem você perceber. O registro mostra o progresso que a sensação esconde.",
    ]),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escolha um único hábito e escreva o gatilho: “depois de ___, eu ___”." },
        { id: blockId(), text: "Escreva o dia mínimo dele, pequeno o bastante para o pior dia." },
        { id: blockId(), text: "Marque no calendário o dia 66. Não o 21." },
      ],
    }),
    block("appCta", {
      title: "Veja a curva acontecer",
      text: "No app Armadura Mental, cada dia cumprido fortalece um atributo e a Jornada mostra o calendário inteiro. Falhar um dia não zera o progresso, como no estudo.",
    }),
    h2("Resumo"),
    p(
      "Hábitos levam tempo, e esse tempo varia muito de pessoa para pessoa e de comportamento para comportamento. A boa notícia é que o processo é mais tolerante do que parece: o que conta é a repetição no mesmo contexto ao longo de meses, não a perfeição.",
    ),
  ),
  faq: [
    {
      question: "Formar um hábito leva 21 dias?",
      answer:
        "Não há medição que sustente esse número. No estudo da University College London, o tempo típico foi de 66 dias, com variação de 18 a 254 dias.",
    },
    {
      question: "Se eu perder um dia, tenho que recomeçar do zero?",
      answer:
        "Não. No estudo, deixar de fazer o comportamento em uma oportunidade isolada não afetou de forma relevante a formação do hábito. O cuidado é não deixar a falha virar sequência.",
    },
    {
      question: "Por que algumas pessoas levaram mais de 200 dias?",
      answer:
        "O tempo varia com a pessoa, com o comportamento e com a consistência da repetição. No estudo, quem repetia com mais regularidade teve curvas de automatismo mais bem definidas.",
    },
    {
      question: "Como saber se um hábito já está formado?",
      answer:
        "Quando ele acontece sem você precisar decidir: o gatilho aparece e o comportamento vem quase sozinho. É isso que o estudo chamou de automatismo.",
    },
  ],
};
