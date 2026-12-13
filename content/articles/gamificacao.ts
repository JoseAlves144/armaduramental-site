import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Rodada de fevereiro · fontes E5 (Hamari, Koivisto & Sarsa, 2014 — conferido em 2026-12-12: 24 estudos empíricos;
 * efeitos positivos, muito dependentes do contexto e de quem usa), E4 e E1. Sem prometer que funciona para todos.
 * O app é da própria marca: o texto diz isso e não exagera. Gravado como RASCUNHO na produção.
 */
export const articleGamificacao: SeedArticle = {
  slug: "gamificacao-funciona-para-criar-habitos",
  title: "Gamificação funciona para criar hábitos? O que dizem os estudos",
  excerpt:
    "Pontos, níveis e conquistas ajudam a manter hábitos? Uma revisão de 24 estudos encontrou efeitos positivos, mas que dependem muito do contexto e de quem usa.",
  category: "gamificacao",
  tags: ["formacao-de-habitos", "estudos", "metas"],
  publishedAt: "2027-02-15T09:00:00.000Z",
  coverMotif: "curve",
  references: ["E5", "E4", "E1"],
  seo: {
    title: "Gamificação ajuda a criar hábitos? O que dizem os estudos",
    description:
      "Revisão de 24 estudos: a gamificação tem efeitos positivos, mas depende do contexto e de quem usa. Veja quando pontos e níveis ajudam e quando atrapalham.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Em parte. Uma revisão de 24 estudos empíricos encontrou efeitos positivos da gamificação, mas muito dependentes do contexto e de quem usa. Pontos, níveis e conquistas ajudam mais quando tornam o progresso visível e apoiam um plano; não substituem o plano.",
    }),
    p(
      "A Armadura Mental tem um app que transforma hábitos em missões, com XP, níveis e atributos. Por isso mesmo, devemos ser honestos sobre o que a ciência diz da gamificação: ela ajuda, mas não faz mágica.",
    ),
    h2("O que é gamificação"),
    p(
      "Gamificação é usar elementos de jogos fora dos jogos: pontos, níveis, medalhas, rankings, desafios, histórias. A ideia é que esses elementos tornem uma atividade mais motivadora, como estudar, se exercitar ou manter um hábito.",
    ),
    h2("O que a revisão encontrou"),
    p(
      "Em 2014, Juho Hamari, Jonna Koivisto e Harri Sarsa, pesquisadores finlandeses, revisaram 24 estudos empíricos sobre gamificação em áreas como educação, saúde, trabalho e comércio. A maioria encontrou efeitos positivos, mas com uma ressalva forte: os efeitos dependiam muito do contexto em que a gamificação era aplicada e das pessoas que a usavam. Alguns estudos encontraram resultados mistos.",
    ),
    block("reference", {
      reference: "E5",
      finding:
        "Revisões de estudos mostram que a gamificação tem efeito positivo, mas não mágico, e que depende do contexto e de quem usa.",
    }),
    h2("Quando ajuda"),
    ul([
      "**Quando torna o progresso visível.** Monitorar o progresso aumenta a chance de atingir metas, segundo uma meta-análise de 138 estudos. Barras, níveis e calendários são formas de monitorar.",
      "**Quando recompensa a constância, não só o resultado.** Ganhar pontos por aparecer, inclusive no dia mínimo, reforça o comportamento que forma o hábito.",
      "**Quando a pessoa gosta do formato.** Para quem curte jogos, os elementos de jogo podem deixar a rotina mais leve. Para outros, são só ruído.",
    ]),
    block("reference", {
      reference: "E4",
      finding:
        "Monitorar o progresso aumenta a chance de atingir metas. O efeito foi maior quando o progresso era registrado fisicamente ou tornado público.",
    }),
    h2("Quando atrapalha"),
    ul([
      "**Quando a sequência vira tudo.** Se perder um dia zera todo o progresso, uma falha parece fracasso total. No estudo dos 66 dias, perder um dia isolado não comprometeu a formação do hábito, e o sistema de pontos deveria refletir isso.",
      "**Quando os pontos viram o objetivo.** Se você faz a tarefa só pela recompensa, ela pode perder o sentido quando a novidade passa.",
      "**Quando a comparação desanima.** Rankings motivam alguns e afastam outros, principalmente quem está começando.",
    ]),
    block("reference", {
      reference: "E1",
      finding:
        "A mediana até a automaticidade foi de 66 dias, com variação de 18 a 254 dias. Perder um dia isolado não comprometeu a formação do hábito.",
    }),
    h2("Como usar a gamificação a seu favor"),
    h3("1. Primeiro o plano, depois o jogo"),
    p(
      "Defina o hábito, o gatilho e o dia mínimo. Só depois escolha como registrar e se quer pontos ou níveis. O jogo é a embalagem; o plano é o conteúdo.",
    ),
    h3("2. Prefira sistemas que perdoam a falha"),
    p(
      "Escolha (ou monte) um registro em que falhar um dia não apague o que você construiu. Sequências são úteis, mas o progresso acumulado deveria ficar.",
    ),
    h3("3. Recompense a constância"),
    p(
      "Conte o dia mínimo como vitória. Quem ganha pontos só no dia perfeito aprende que dia ruim não vale a pena; quem ganha pontos por aparecer aprende a aparecer.",
    ),
    h3("4. Observe se funciona para você"),
    p(
      "Os efeitos dependem de quem usa. Depois de duas ou três semanas, pergunte: os pontos me ajudam a voltar no dia ruim, ou viraram uma obrigação a mais? Ajuste ou abandone o que não ajuda.",
    ),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escolha um hábito e escreva o gatilho e o dia mínimo antes de pensar em pontos." },
        {
          id: blockId(),
          text: "Defina uma recompensa por constância: por exemplo, um ponto por dia cumprido, mínimo incluído.",
        },
        { id: blockId(), text: "Marque daqui a três semanas uma revisão: o jogo está ajudando?" },
      ],
    }),
    block("appCta", {
      title: "Como o app faz",
      text: "No app Armadura Mental, cada missão cumprida dá XP e fortalece um atributo. Falhar zera só a sequência, nunca o XP nem o nível, e o Descanso do Guerreiro protege os dias de pausa.",
    }),
    h2("Resumo"),
    p(
      "Gamificação funciona em parte: os estudos mostram efeitos positivos, mas que dependem do contexto e de quem usa. Ela ajuda mais quando torna o progresso visível, recompensa a constância e perdoa a falha. Use-a como apoio de um plano, não como substituto dele.",
    ),
  ),
  faq: [
    {
      question: "Gamificação funciona?",
      answer:
        "Uma revisão de 24 estudos encontrou efeitos positivos na maioria, mas muito dependentes do contexto e de quem usa. Não é garantia, e sim uma ferramenta que pode ajudar.",
    },
    {
      question: "Apps de hábitos com pontos e níveis ajudam?",
      answer:
        "Podem ajudar, principalmente por tornar o progresso visível, o que a pesquisa associa a mais chance de atingir metas. Prefira os que não apagam o progresso depois de uma falha.",
    },
    {
      question: "E se eu não gostar de jogos?",
      answer:
        "Os efeitos dependem da pessoa. Um registro simples, em papel ou planilha, também torna o progresso visível. O importante é registrar com constância.",
    },
  ],
};
