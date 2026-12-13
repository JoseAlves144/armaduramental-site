import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Rodada de fevereiro · fontes E3 (Dai, Milkman & Riis, 2014, conferido em 2026-12-04: três estudos de campo —
 * buscas por "diet" no Google, idas à academia e compromissos com metas) e E2. Gravado como RASCUNHO na produção.
 */
export const articleEfeitoRecomeco: SeedArticle = {
  slug: "efeito-recomeco-por-que-segunda-feira-da-vontade-de-mudar",
  title: "Efeito recomeço: por que segunda-feira dá vontade de mudar (e como usar isso)",
  excerpt:
    "Começo de semana, de mês ou aniversário: datas marcantes aumentam a vontade de mudar. Veja o que a pesquisa da Wharton mostrou e como transformar o marco em sistema.",
  category: "habitos",
  tags: ["metas", "formacao-de-habitos", "estudos"],
  publishedAt: "2027-01-25T09:00:00.000Z",
  coverMotif: "year",
  references: ["E3", "E2"],
  seo: {
    title: "Efeito recomeço: por que segunda-feira dá vontade de mudar",
    description:
      "Datas marcantes aumentam a busca por mudança: é o efeito recomeço. Veja o que mostram os estudos e como usar o próximo marco sem cair no “começo segunda”.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Efeito recomeço é o aumento da vontade de mudar logo depois de datas marcantes, como uma segunda-feira, o primeiro dia do mês ou um aniversário. Pesquisadores da Wharton observaram esse padrão em buscas sobre dieta, idas à academia e compromissos com metas. O marco ajuda a começar; o sistema é o que faz continuar.",
    }),
    p(
      "“Começo na segunda.” A frase virou piada porque quase todo mundo já disse, e quase todo mundo já viu a segunda-feira passar. Mas a vontade de recomeçar numa data marcante não é bobagem: ela tem nome, foi medida e pode ser usada a seu favor.",
    ),
    h2("O que a pesquisa mostrou"),
    p(
      "Em 2014, Hengchen Dai, Katherine Milkman e Jason Riis, da Wharton School, publicaram na _Management Science_ três estudos com dados do mundo real. Eles observaram que as buscas no Google pela palavra “dieta”, as idas à academia e os compromissos com metas aumentam logo depois de **marcos temporais**: o começo de uma semana, de um mês, de um ano ou de um semestre, aniversários e feriados.",
    ),
    block("reference", {
      reference: "E3",
      finding:
        "Marcos temporais, como o início de um ano, de um mês ou de uma semana, aumentam comportamentos de busca por mudança, como pesquisar sobre dieta, ir à academia e assumir compromissos com metas.",
    }),
    h2("Por que as datas mexem com a gente"),
    p("A explicação proposta pelos autores tem duas partes:"),
    ul([
      "**A data separa o “eu antigo” do “eu novo”.** As falhas ficam no capítulo anterior, e começar parece mais leve.",
      "**A data faz olhar a vida de longe.** Em vez de pensar no dia de hoje, você pensa no mês, no ano, em quem quer ser. Esse olhar amplo puxa metas maiores.",
    ]),
    p(
      "As duas coisas ajudam a começar. Nenhuma delas garante continuar. É por isso que tantos recomeços de segunda-feira terminam na quarta.",
    ),
    h2("O lado ruim do “começo segunda”"),
    p(
      "O mesmo mecanismo pode virar desculpa. Se o recomeço só vale numa data especial, qualquer falha na terça empurra tudo para a próxima segunda. E a semana vira um ciclo de começo empolgado e abandono silencioso.",
    ),
    p(
      "A saída não é desprezar os marcos, e sim mudar o que acontece neles: em vez de recomeçar do zero, você **revisa e ajusta** um sistema que já existe.",
    ),
    h2("Como usar o efeito recomeço a seu favor"),
    h3("1. Use o marco para montar o sistema, não só a meta"),
    p(
      "Na próxima data marcante, não escreva só o que você quer. Escreva até três hábitos, o dia mínimo de cada um e o gatilho no formato “quando… então…”. Esse tipo de plano teve efeito médio a grande numa meta-análise de 94 testes.",
    ),
    block("reference", {
      reference: "E2",
      finding:
        "Planos no formato “quando… então…” aumentam a chance de executar uma meta. Na meta-análise de 2006 (94 testes, mais de 8 mil participantes), o efeito foi de tamanho médio a grande.",
    }),
    h3("2. Crie seus próprios marcos"),
    p(
      "Você não precisa esperar janeiro. O começo de qualquer semana já é um marco, e você pode criar outros: o dia 1 de um protocolo, o primeiro dia depois das férias, a mudança de turno no trabalho. Dar nome ao marco (“semana 1 do Protocolo”) reforça a sensação de capítulo novo.",
    ),
    h3("3. Transforme a segunda-feira em revisão"),
    p(
      "Use o domingo à noite ou a segunda de manhã para dez minutos de revisão: o que funcionou, onde travei, o que muda. Assim o marco semanal deixa de ser “recomeço do zero” e vira “ajuste do sistema”.",
    ),
    h3("4. Não espere o próximo marco depois de uma falha"),
    p(
      "Falhou na terça? A próxima oportunidade é amanhã, não a próxima segunda. Faça o dia mínimo e siga. O marco serve para começar e para revisar; não é a única porta de entrada.",
    ),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escolha o seu próximo marco (a próxima segunda, o dia 1 do mês) e anote na agenda." },
        {
          id: blockId(),
          text: "Escreva o hábito, o dia mínimo e o gatilho “quando ___, então ___” para começar nesse dia.",
        },
        { id: blockId(), text: "Marque também um horário fixo de revisão semanal de dez minutos." },
      ],
    }),
    block("appCta", {
      title: "Recomeço sem zerar",
      text: "No app Armadura Mental, uma falha zera só a sequência: o XP e o nível continuam. Cada segunda-feira vira uma nova semana na Jornada, sem apagar o que você já construiu.",
    }),
    h2("Resumo"),
    p(
      "A vontade de recomeçar em datas marcantes é real e tem nome: efeito recomeço. Use os marcos para montar e revisar um sistema pequeno, com gatilho e dia mínimo, e não para recomeçar do zero toda segunda. Depois de uma falha, o melhor marco é o dia seguinte.",
    ),
  ),
  faq: [
    {
      question: "O que é o efeito recomeço?",
      answer:
        "É o aumento da vontade de mudar logo depois de datas marcantes, como o começo de uma semana, de um mês ou de um ano. O nome vem de um estudo da Wharton School publicado em 2014.",
    },
    {
      question: "Começar na segunda-feira funciona?",
      answer:
        "A segunda-feira ajuda a começar, porque funciona como marco. Mas sem plano o efeito passa rápido. Use o marco para montar um sistema com gatilho, dia mínimo e registro.",
    },
    {
      question: "Se eu falhar no meio da semana, espero a próxima segunda?",
      answer:
        "Não. Volte no dia seguinte com o dia mínimo. Use a segunda-feira para revisar e ajustar o plano, não como a única chance de recomeçar.",
    },
  ],
};
