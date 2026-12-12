import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Pauta 04/01/2027 · fonte E2: Gollwitzer (1999) e a meta-análise de Gollwitzer & Sheeran (2006), conferida em
 * 2026-12-12 (94 testes independentes, 8.461 participantes, d = 0,65, efeito médio a grande). E7 para o WOOP.
 * Sem converter d em porcentagem. Gravado como RASCUNHO na produção.
 */
export const articleQuandoEntao: SeedArticle = {
  slug: "intencoes-de-implementacao-metodo-quando-entao",
  title: "Intenções de implementação: o método “quando… então…” para criar uma rotina",
  excerpt:
    "Decidir quando, onde e como você vai agir, antes da hora, tem efeito médio a grande em 94 testes. Veja como escrever um bom plano “quando… então…”.",
  category: "psicologia",
  tags: ["formacao-de-habitos", "estudos", "metas"],
  publishedAt: "2027-01-04T09:00:00.000Z",
  coverMotif: "trigger",
  references: ["E2", "E7"],
  seo: {
    title: "Método “quando… então…”: como criar uma rotina que funciona",
    description:
      "Intenções de implementação: o que a meta-análise de 94 testes mostrou e como escrever planos “quando… então…” para criar uma rotina sem depender de vontade.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Intenção de implementação é um plano no formato “quando [situação], então [ação]”. Em vez de só querer algo (“vou ler mais”), você decide antes quando, onde e como vai agir. Uma meta-análise com 94 testes encontrou efeito médio a grande desse tipo de plano sobre o cumprimento de metas.",
    }),
    p(
      "A maioria das metas falha no mesmo ponto: entre querer e fazer. Você quer ler mais, treinar, estudar, e mesmo assim o dia passa sem que a hora certa apareça. O psicólogo Peter Gollwitzer estudou esse intervalo por décadas e chegou a uma ferramenta simples de usar e bem testada.",
    ),
    h2("Meta não é plano"),
    p(
      "Gollwitzer separa dois tipos de decisão. A **intenção de meta** diz o que você quer: “quero ler mais”. A **intenção de implementação** diz quando, onde e como você vai agir: “quando eu deitar, então leio uma página antes de pegar o celular”.",
    ),
    p(
      "A primeira deixa a decisão para o momento, quando você está cansado, distraído ou sem vontade. A segunda toma a decisão antes. Quando a situação aparece, a ação vem quase sozinha, porque já foi escolhida.",
    ),
    h2("O que a pesquisa mostrou"),
    p(
      "Em 2006, Gollwitzer e Paschal Sheeran reuniram os estudos disponíveis em uma meta-análise: 94 testes independentes, com mais de 8 mil participantes, sobre metas de saúde, estudo, trabalho e outras áreas. Formar intenções de implementação teve um efeito de tamanho **médio a grande** sobre o cumprimento das metas.",
    ),
    block("reference", {
      reference: "E2",
      finding:
        "Planos no formato “quando… então…” aumentam a chance de executar uma meta. Na meta-análise de 2006 (94 testes, mais de 8 mil participantes), o efeito foi de tamanho médio a grande.",
    }),
    p(
      "Um cuidado ao ler esse número: “médio a grande” é a forma como a psicologia classifica o tamanho do efeito. Ele não quer dizer que o plano funciona sempre, nem para todos. Quer dizer que, em média, quem planejou dessa forma cumpriu mais as metas do que quem só tinha a intenção.",
    ),
    h2("Por que funciona"),
    p("A explicação proposta pelos pesquisadores tem duas partes:"),
    ul([
      "**A situação fica marcada.** Depois de escrever “quando eu abrir o notebook”, abrir o notebook passa a chamar a sua atenção como o momento de agir.",
      "**A resposta fica pronta.** Você não precisa decidir de novo, nem negociar consigo mesmo. A ação está associada à situação.",
    ]),
    p(
      "É por isso que o método combina tão bem com hábitos. Um hábito é exatamente isso: uma ação que dispara sozinha num contexto. O plano “quando… então…” é uma forma de construir esse atalho de propósito.",
    ),
    h2("Como escrever um bom plano"),
    h3("1. Escolha um gatilho que já acontece todo dia"),
    p(
      "Os melhores gatilhos são eventos fixos da sua rotina: terminar o café da manhã, chegar do trabalho, abrir o notebook, deitar. Evite gatilhos vagos, como “quando tiver tempo” ou “de manhã”: eles não marcam um momento claro.",
    ),
    h3("2. Torne a ação concreta e pequena"),
    p(
      "“Então leio” é melhor do que “então estudo mais”. “Então leio uma página” é melhor ainda. Quanto mais clara e menor a ação, menor a chance de travar no começo.",
    ),
    h3("3. Diga onde"),
    p(
      "Lugar faz parte do contexto. “Quando eu chegar em casa, então visto a roupa de treino **no quarto**” deixa menos espaço para improviso do que “quando eu chegar em casa, então treino”.",
    ),
    h3("4. Faça um plano para o obstáculo"),
    p(
      "O mesmo formato serve para os imprevistos: “se eu chegar tarde, então faço só 10 agachamentos”. Planejar a resposta ao obstáculo é a base do método WOOP, da psicóloga Gabriele Oettingen, que combina o contraste entre desejo e obstáculo com planos “quando… então…”.",
    ),
    block("reference", {
      reference: "E7",
      finding:
        "Só visualizar o sucesso pode reduzir o esforço. Comparar o desejo com o obstáculo real e planejar a resposta é a base do método WOOP.",
    }),
    h2("Exemplos prontos"),
    ul([
      "Quando eu terminar o café da manhã, então leio 10 páginas na mesa da cozinha.",
      "Quando eu abrir o notebook, então escrevo as 3 tarefas do dia antes de abrir o e-mail.",
      "Quando eu chegar do trabalho, então visto a roupa de treino.",
      "Quando eu pegar o celular na cama, então coloco para carregar fora do quarto.",
      "Se eu perder o horário do treino, então faço 10 minutos de caminhada depois do jantar.",
    ]),
    h2("Erros comuns"),
    ul([
      "**Planos demais de uma vez.** Comece com um a três. Cada plano novo disputa atenção.",
      "**Gatilho que nem sempre acontece.** “Quando eu for à academia” não ajuda quem ainda não vai à academia.",
      "**Ação grande demais.** Se o plano exige uma hora livre, ele vai falhar no primeiro dia corrido.",
      "**Não revisar.** Se o plano falhou três vezes na semana, ajuste o gatilho ou diminua a ação.",
    ]),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escolha uma meta que vive ficando para depois." },
        {
          id: blockId(),
          text: "Escreva o plano: “quando ___ (algo que já acontece todo dia), então ___ (ação pequena)”.",
        },
        { id: blockId(), text: "Escreva também o plano do obstáculo: “se ___, então ___”." },
      ],
    }),
    block("appCta", {
      title: "Gatilhos no app",
      text: "No app Armadura Mental, cada missão tem horário e lembrete: o seu “quando” vira um aviso no celular, e o “então” vira uma missão marcada em um toque.",
    }),
    h2("Resumo"),
    p(
      "Querer não basta: o que aumenta a chance de agir é decidir antes quando, onde e como. Escreva planos “quando… então…” com um gatilho fixo e uma ação pequena, inclua um plano para o obstáculo e revise o que não funcionou. É a ferramenta de comportamento com uma das bases de evidência mais sólidas para quem quer criar uma rotina.",
    ),
  ),
  faq: [
    {
      question: "O que é intenção de implementação?",
      answer:
        "É um plano no formato “quando [situação], então [ação]”, que define antes quando, onde e como você vai agir. O conceito é do psicólogo Peter Gollwitzer.",
    },
    {
      question: "O método “quando… então…” funciona mesmo?",
      answer:
        "Uma meta-análise de 2006, com 94 testes e mais de 8 mil participantes, encontrou efeito de tamanho médio a grande sobre o cumprimento de metas. Funciona em média, não sempre nem para todos.",
    },
    {
      question: "Quantos planos devo fazer?",
      answer:
        "Comece com um a três. Planos demais disputam atenção e ficam difíceis de lembrar. Quando um virar automático, acrescente outro.",
    },
    {
      question: "Qual a diferença para uma meta comum?",
      answer:
        "A meta diz o que você quer; o plano diz o momento e a ação. “Ler mais” é meta. “Quando eu deitar, então leio uma página” é plano.",
    },
  ],
};
