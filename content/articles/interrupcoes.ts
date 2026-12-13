import { block, blockId, doc, h2, h3, p } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Rodada de fevereiro · fonte E9 (Mark, Gudith & Klocke, 2008 — conferido em 2026-12-12: interrompidos terminaram
 * mais rápido, sem perder qualidade, com mais estresse, frustração, pressão de tempo e esforço, já após 20 minutos).
 * NUNCA atribuir "23 minutos para retomar o foco" a este estudo. E2 para os planos. Gravado como RASCUNHO.
 */
export const articleInterrupcoes: SeedArticle = {
  slug: "interrupcoes-e-foco-o-custo-de-ser-interrompido",
  title: "Interrupções e foco: o custo escondido de ser interrompido o tempo todo",
  excerpt:
    "Num experimento, quem foi interrompido terminou as tarefas mais rápido, mas com mais estresse e frustração. Veja o que a pesquisa de Gloria Mark mostrou e como proteger o foco.",
  category: "produtividade",
  tags: ["estudos", "autocontrole", "metas"],
  publishedAt: "2027-02-08T09:00:00.000Z",
  coverMotif: "battery",
  references: ["E9", "E2"],
  seo: {
    title: "Interrupções e foco: o custo de ser interrompido",
    description:
      "Interrompidos, trabalhamos mais rápido, mas com mais estresse e frustração. O que mostrou o estudo de Gloria Mark e 5 formas de proteger seu foco.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Interrupções cobram um preço mesmo quando parecem não atrapalhar. Num experimento de Gloria Mark e colegas, quem foi interrompido terminou as tarefas mais rápido e sem perder qualidade, mas com mais estresse, frustração, pressão de tempo e esforço, já depois de 20 minutos. Proteger o foco é proteger a energia.",
    }),
    p(
      "Uma mensagem, uma notificação, um colega com “uma pergunta rápida”. Cada interrupção parece pequena, e muita gente sente que dá conta de todas. Uma pesquisa da Universidade da Califórnia em Irvine mostra que a conta existe, só que ela chega por outro caminho.",
    ),
    h2("O experimento"),
    p(
      "Em 2008, Gloria Mark, Daniela Gudith e Ulrich Klocke publicaram um experimento na conferência CHI, uma das principais da área de interação humano-computador. Os participantes respondiam e-mails de trabalho; parte deles era interrompida no meio da tarefa, e parte trabalhava sem interrupções.",
    ),
    h2("O resultado surpreendente"),
    p(
      "Quem foi interrompido **terminou as tarefas em menos tempo**, e a qualidade do trabalho não caiu. À primeira vista, parece que as interrupções não fizeram mal. Mas o mesmo grupo relatou **mais estresse, mais frustração, mais pressão de tempo, mais carga mental e mais esforço**. E isso apareceu depois de apenas 20 minutos de trabalho interrompido.",
    ),
    block("reference", {
      reference: "E9",
      finding:
        "Pessoas interrompidas terminaram as tarefas mais rápido, sem perder qualidade, mas relataram mais estresse, frustração, pressão de tempo e esforço, já depois de 20 minutos.",
    }),
    p(
      "A interpretação dos autores: as pessoas compensam as interrupções trabalhando mais rápido, e pagam por isso com estresse. O trabalho sai, mas o custo vai para você.",
    ),
    p(
      "Um esclarecimento importante: circula na internet a ideia de que “leva 23 minutos para retomar o foco depois de uma interrupção”, muitas vezes atribuída a este estudo. Esse número **não vem** deste artigo, e por isso não o usamos aqui.",
    ),
    h2("Por que isso importa para os seus hábitos"),
    p(
      "Estresse e cansaço no fim do dia são o terreno onde os hábitos quebram. Se o seu trabalho é uma sequência de interrupções, você chega à noite com menos disposição para ler, treinar ou estudar. Proteger blocos de foco durante o dia é também proteger os hábitos da noite.",
    ),
    h2("Como proteger o foco"),
    h3("1. Crie blocos sem interrupção"),
    p(
      "Escolha um ou dois blocos por dia, de 30 a 90 minutos, para o trabalho que mais exige atenção. Durante esse tempo, notificações desligadas e celular longe da mesa.",
    ),
    h3("2. Escreva o plano do bloco"),
    p(
      "Use o formato “quando… então…”: “quando eu abrir o notebook às 9h, então trabalho no relatório até as 10h com o celular na gaveta”. Planos assim tiveram efeito médio a grande numa meta-análise de 94 testes.",
    ),
    block("reference", {
      reference: "E2",
      finding:
        "Planos no formato “quando… então…” aumentam a chance de executar uma meta. Na meta-análise de 2006 (94 testes, mais de 8 mil participantes), o efeito foi de tamanho médio a grande.",
    }),
    h3("3. Junte as interrupções"),
    p(
      "Em vez de responder mensagens o dia todo, marque horários para isso: por exemplo, no fim de cada bloco de foco. Quem precisa de você saberá quando terá resposta.",
    ),
    h3("4. Avise as pessoas"),
    p(
      "Um status “em foco até as 10h” ou uma conversa com a equipe sobre horários sem reuniões reduz as interrupções na origem. Nem toda interrupção vem do celular.",
    ),
    h3("5. Anote antes de trocar de tarefa"),
    p(
      "Quando a interrupção for inevitável, anote em uma linha onde você parou e qual era o próximo passo. Voltar fica mais fácil e a cabeça fica mais leve.",
    ),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escolha um bloco de 45 minutos amanhã para a tarefa mais importante." },
        { id: blockId(), text: "Escreva o plano: “quando ___, então trabalho em ___ com o celular longe”." },
        { id: blockId(), text: "Defina dois horários fixos do dia para responder mensagens." },
      ],
    }),
    block("appCta", {
      title: "Foco como atributo",
      text: "No app Armadura Mental, missões de foco fortalecem o atributo Foco. Cadastre o seu bloco diário como missão, com lembrete no horário escolhido.",
    }),
    h2("Resumo"),
    p(
      "Interrupções podem não atrasar o trabalho, mas aumentam o estresse, a frustração e o esforço. Proteja blocos de foco, escreva o plano de cada bloco, junte as mensagens em horários fixos e anote onde parou. O ganho vai além do trabalho: sobra energia para os hábitos da noite.",
    ),
  ),
  faq: [
    {
      question: "Interrupções diminuem a produtividade?",
      answer:
        "No experimento de Gloria Mark e colegas, as pessoas interrompidas terminaram mais rápido e sem perder qualidade, mas com mais estresse, frustração e esforço. O custo apareceu no bem-estar, não no prazo.",
    },
    {
      question: "É verdade que leva 23 minutos para retomar o foco?",
      answer:
        "Esse número circula muito, mas não vem do estudo de 2008 citado aqui. Preferimos não usá-lo sem uma fonte verificada.",
    },
    {
      question: "Quanto tempo deve durar um bloco de foco?",
      answer:
        "Não existe número mágico. Comece com 30 a 45 minutos sem interrupções e aumente conforme ficar mais fácil.",
    },
  ],
};
