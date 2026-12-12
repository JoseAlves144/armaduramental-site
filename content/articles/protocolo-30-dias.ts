import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Pauta 28/12/2026 · versão em artigo do Protocolo 2027 (PDF da isca). Fontes E1, E2, E3, E4 e E7, nos limites
 * da lista verificada: números de E2 e E4 conferidos em 2026-12-12. Gravado como RASCUNHO na produção.
 */
export const articleProtocolo30Dias: SeedArticle = {
  slug: "protocolo-de-30-dias-como-criar-3-habitos",
  title: "Protocolo de 30 dias: como criar 3 hábitos em janeiro (guia completo)",
  excerpt:
    "Três hábitos, um dia mínimo para cada, um gatilho e um registro diário. O guia completo do Protocolo 2027, com a ciência por trás de cada regra.",
  category: "habitos",
  tags: ["formacao-de-habitos", "ano-novo", "metas"],
  publishedAt: "2026-12-28T09:00:00.000Z",
  coverMotif: "shield",
  references: ["E3", "E1", "E2", "E4", "E7"],
  seo: {
    title: "Como criar hábitos: Protocolo de 30 dias (guia completo)",
    description:
      "Como criar 3 hábitos em 30 dias sem depender de motivação: dia mínimo, gatilho “quando… então…”, registro diário e revisão de domingo.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Para criar hábitos em 30 dias, escolha só três comportamentos, defina a versão mínima de cada um, prenda cada um a um gatilho no formato “quando… então…”, registre todo dia e revise aos domingos. Trinta dias não deixam o hábito pronto: são a primeira camada de um processo que costuma levar mais tempo.",
    }),
    p(
      "Janeiro é o mês em que mais gente tenta mudar e, poucas semanas depois, o mês em que mais gente desiste. O Protocolo 2027 nasceu para usar a energia do começo do ano sem depender dela. Este é o guia completo: as cinco regras, os quatro passos e o motivo de cada um, com as fontes.",
    ),
    h2("Por que janeiro ajuda, e por que não basta"),
    p(
      "Pesquisadores da Wharton chamam de **efeito recomeço** o aumento da busca por mudança logo depois de datas marcantes, como o início de um ano, de um mês ou de uma semana. A vontade de janeiro é real. O problema é que ela é combustível de curta duração: se o plano depende dela, acaba junto com ela.",
    ),
    block("reference", {
      reference: "E3",
      finding:
        "Marcos temporais, como o início de um ano, de um mês ou de uma semana, aumentam comportamentos de busca por mudança, como pesquisar sobre dieta, ir à academia e assumir compromissos com metas.",
    }),
    p(
      "Por isso o protocolo trata janeiro como a largada, não como a corrida. A meta dos 30 dias é montar um sistema que continue funcionando em fevereiro.",
    ),
    h2("Por que 30 dias, e não 21"),
    p(
      "O número “21 dias” não vem de pesquisa sobre formação de hábitos. No estudo da University College London que acompanhou pessoas criando hábitos novos, o tempo **mediano** até o comportamento ficar automático foi de 66 dias, com uma variação enorme: de 18 a 254 dias, conforme a pessoa e o hábito.",
    ),
    block("reference", {
      reference: "E1",
      finding:
        "A mediana até a automaticidade foi de 66 dias, com variação de 18 a 254 dias. Perder um dia isolado não comprometeu a formação do hábito.",
    }),
    p(
      "Trinta dias, portanto, não terminam o trabalho. Eles são a fase em que você prova para si mesmo que o sistema aguenta a rotina real, inclusive os dias ruins, e monta a base para os 36 dias seguintes.",
    ),
    h2("As cinco regras"),
    p("Nenhuma das regras depende de motivação. Todas foram pensadas para o pior dia, não para o melhor."),
    h3("1. Três hábitos, não dez"),
    p(
      "Um para o corpo, um para a mente, um para o foco. Mais do que isso divide a atenção e aumenta a chance de abandonar tudo de uma vez. Três cabe na memória e se registra em segundos.",
    ),
    h3("2. Todo hábito tem um dia mínimo"),
    p(
      "É a menor versão que ainda conta: uma página, dez agachamentos, uma questão resolvida. No dia ruim, você faz o mínimo, sem culpa e sem compensar amanhã. O dia mínimo é o que impede o hábito de chegar a zero.",
    ),
    h3("3. Todo hábito tem um gatilho"),
    p(
      "Escreva cada hábito no formato “quando ___, então ___”: “quando eu deitar, então leio uma página antes de pegar o celular”. Esse tipo de plano, chamado de **intenção de implementação**, foi testado em dezenas de estudos. Uma meta-análise de 2006 reuniu 94 testes, com mais de 8 mil participantes, e encontrou um efeito de tamanho médio a grande sobre o cumprimento de metas.",
    ),
    block("reference", {
      reference: "E2",
      finding:
        "Planos no formato “quando… então…” aumentam a chance de executar uma meta. Na meta-análise de 2006 (94 testes, mais de 8 mil participantes), o efeito foi de tamanho médio a grande.",
    }),
    h3("4. Nunca falhe duas vezes seguidas"),
    p(
      "Falhou hoje? Amanhã é dia mínimo, obrigatório. No estudo dos 66 dias, perder um dia isolado não atrapalhou a formação do hábito. Uma falha é um acidente; duas seguidas começam a formar outro hábito, o de não fazer.",
    ),
    h3("5. Registre todo dia e revise todo domingo"),
    p(
      "Uma meta-análise com 138 estudos e quase 20 mil participantes mostrou que acompanhar o próprio progresso aumenta a chance de atingir metas, e que o efeito é maior quando o registro é feito por escrito ou compartilhado. Marcar o dia leva cinco segundos e é a parte mais barata do protocolo.",
    ),
    block("reference", {
      reference: "E4",
      finding:
        "Monitorar o progresso aumenta a chance de atingir metas. O efeito foi maior quando o progresso era registrado fisicamente ou tornado público.",
    }),
    h2("Os quatro passos"),
    h3("Passo 1: escolha seus três hábitos (15 minutos)"),
    p("Para cada área, escreva três coisas: a versão ideal, o dia mínimo e o gatilho. Um exemplo completo:"),
    ul([
      "**Corpo:** treinar 40 minutos · dia mínimo: 10 agachamentos · quando chegar do trabalho, então visto a roupa de treino.",
      "**Mente:** ler 20 páginas · dia mínimo: 1 página · quando deitar, então leio antes de pegar o celular.",
      "**Foco:** 60 minutos de trabalho profundo · dia mínimo: abrir o material e fazer 1 tarefa · quando abrir o notebook, então escrevo as 3 tarefas do dia.",
    ]),
    p(
      "Faça o teste rápido em cada hábito: o dia mínimo cabe em menos de dois minutos? O gatilho é algo que já acontece todo dia? Você sabe exatamente onde vai fazer? Se alguma resposta for não, diminua o hábito. Pequeno e cumprido vale mais que grande e abandonado.",
    ),
    h3("Passo 2: prepare o ambiente e o plano do pior dia (20 minutos)"),
    p(
      "Deixe o que é bom visível e fácil: a roupa de treino separada na noite anterior, o livro em cima do travesseiro, o material de estudo aberto na mesa. E dificulte o que atrapalha: celular carregando fora do quarto, notificações desligadas no horário de foco.",
    ),
    p(
      "Depois, escreva os obstáculos mais prováveis e o que você fará quando eles aparecerem: “se eu chegar tarde e cansado, então faço só os dias mínimos e durmo”. Pensar no obstáculo antes ajuda mais do que só imaginar o sucesso. É a ideia central do contraste mental, da psicóloga Gabriele Oettingen.",
    ),
    block("reference", {
      reference: "E7",
      finding:
        "Só visualizar o sucesso pode reduzir o esforço. Comparar o desejo com o obstáculo real e planejar a resposta é a base do método WOOP.",
    }),
    h3("Passo 3: marque o rastreador todos os dias"),
    p(
      "Use três marcas: versão ideal, dia mínimo e falha. Um dia mínimo vale tanto quanto a versão ideal para a formação do hábito, porque o objetivo destes 30 dias é nunca chegar a zero, e não ser perfeito.",
    ),
    h3("Passo 4: revise todo domingo (10 minutos)"),
    p("Nos dias 7, 14, 21 e 28, responda quatro perguntas:"),
    ul([
      "O que funcionou?",
      "Onde travei, e qual foi o gatilho da falha?",
      "O que muda no ambiente ou no dia mínimo?",
      "Qual é o foco da próxima semana?",
    ]),
    p(
      "A revisão é onde o sistema melhora. Um hábito que falhou três vezes na semana quase sempre está grande demais ou preso a um gatilho que não acontece todo dia.",
    ),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escreva seus três hábitos: corpo, mente e foco." },
        { id: blockId(), text: "Para cada um, escreva o dia mínimo e o gatilho “quando ___, então ___”." },
        { id: blockId(), text: "Escolha onde vai registrar (papel, planilha ou app) e marque o dia 1 hoje mesmo." },
      ],
    }),
    h2("Depois do dia 30"),
    p(
      "Se você chegou ao fim com mais dias cumpridos (ideais ou mínimos) do que falhas, já tem o que mais importa: prova de que consegue manter um sistema. Para os 36 dias seguintes, mantenha os três hábitos, aumente só um deles (por exemplo, o dia mínimo de leitura passa de uma para três páginas) e continue revisando aos domingos.",
    ),
    block("appCta", {
      title: "Protocolo 2027 no app",
      text: "Cadastre os 3 hábitos como missões, com dia mínimo, e acompanhe a Jornada dia a dia. Falhar um dia zera só a sequência, nunca o XP nem o nível.",
    }),
    h2("Resumo"),
    p(
      "Três hábitos, um dia mínimo e um gatilho para cada, registro diário e revisão de domingo. A motivação de janeiro dá a largada; o sistema é o que continua quando ela passa. E a regra que sustenta todas as outras: nunca falhar duas vezes seguidas.",
    ),
  ),
  faq: [
    {
      question: "Dá para criar um hábito em 30 dias?",
      answer:
        "Dá para começar e provar que o sistema funciona. No estudo da University College London, o tempo mediano até o hábito ficar automático foi de 66 dias, com variação de 18 a 254. Os 30 dias são a primeira camada.",
    },
    {
      question: "Por que só três hábitos?",
      answer:
        "Porque cada hábito novo disputa atenção e energia. Três cabem na memória, se registram em segundos e cobrem corpo, mente e foco.",
    },
    {
      question: "O que é o dia mínimo?",
      answer:
        "É a menor versão do hábito que ainda conta, como uma página ou dez agachamentos. Ela existe para os dias ruins: fazer o mínimo mantém o hábito vivo.",
    },
    {
      question: "E se eu falhar um dia?",
      answer:
        "Volte no dia seguinte com o dia mínimo. Perder um dia isolado não compromete a formação do hábito. A regra do protocolo é não falhar duas vezes seguidas.",
    },
  ],
};
