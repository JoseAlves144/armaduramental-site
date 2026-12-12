import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Pauta 18/01/2027 · fontes E11 (Kappes & Oettingen, 2011: fantasias positivas reduziram a energia, medida pela
 * pressão sistólica, e o esforço — conferido em 2026-12-12), E7 (livro e WOOP) e E2. Ressalvas obrigatórias:
 * fantasia ≠ expectativa; nem todo estudo posterior confirma. Gravado como RASCUNHO na produção.
 */
export const articleWoop: SeedArticle = {
  slug: "pensamento-positivo-atrapalha-metodo-woop",
  title: "Pensamento positivo atrapalha? O método WOOP, de Gabriele Oettingen",
  excerpt:
    "Imaginar o futuro ideal pode tirar energia de agir. A psicóloga Gabriele Oettingen propõe outra coisa: olhar para o desejo e para o obstáculo, e planejar.",
  category: "psicologia",
  tags: ["metas", "estudos", "autocontrole"],
  publishedAt: "2027-01-18T09:00:00.000Z",
  coverMotif: "battery",
  references: ["E11", "E7", "E2"],
  seo: {
    title: "Pensamento positivo atrapalha? Conheça o método WOOP",
    description:
      "Fantasiar com o sucesso pode reduzir a energia para agir. Veja o que mostram os estudos de Gabriele Oettingen e como usar o WOOP em 5 minutos.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Depende do tipo de pensamento. Em experimentos, imaginar o futuro ideal como se já tivesse acontecido reduziu a energia e o esforço das pessoas. Já esperar sucesso de forma realista ajuda. O método WOOP, de Gabriele Oettingen, usa o desejo como ponto de partida e acrescenta o obstáculo e um plano.",
    }),
    p(
      "“Visualize o sucesso.” É um dos conselhos mais repetidos sobre metas. A psicóloga Gabriele Oettingen, da Universidade de Nova York, passou anos testando essa ideia em laboratório, e o resultado é menos simples do que o conselho.",
    ),
    h2("Fantasia não é expectativa"),
    p("Oettingen separa duas coisas que costumam ser tratadas como iguais:"),
    ul([
      "**Expectativa positiva:** a avaliação, baseada na sua experiência, de que você tem chance real de conseguir. “Já corri 5 km antes, consigo voltar.”",
      "**Fantasia positiva:** imaginar o futuro ideal como se ele já tivesse acontecido. “Me vejo cruzando a linha de chegada, leve e feliz.”",
    ]),
    p(
      "Expectativas realistas de sucesso costumam acompanhar mais esforço. O problema que a pesquisa encontrou está nas fantasias.",
    ),
    h2("O que os experimentos mostraram"),
    p(
      "Em 2011, Heather Barry Kappes e Gabriele Oettingen publicaram uma série de experimentos no _Journal of Experimental Social Psychology_. Os participantes que imaginavam um futuro idealizado mostraram **menos energia**, medida pela pressão arterial sistólica, e se esforçaram menos do que os que pensavam no mesmo futuro de outras formas.",
    ),
    block("reference", {
      reference: "E11",
      finding:
        "Em experimentos de laboratório, imaginar o futuro ideal reduziu a energia, medida pela pressão arterial sistólica, e o esforço dos participantes.",
    }),
    p(
      "A explicação proposta: a fantasia deixa a mente aproveitar o sucesso antes da hora. O corpo relaxa como se a meta já tivesse sido atingida, e sobra menos energia para o trabalho de verdade.",
    ),
    p(
      "Uma ressalva honesta: estudos posteriores de outros grupos nem sempre confirmaram tudo, e nada disso quer dizer que otimismo faz mal. O ponto é mais estreito: sonhar com o resultado, sozinho, não é plano.",
    ),
    h2("O método WOOP"),
    p(
      "A partir dessas pesquisas, Oettingen criou um exercício de poucos minutos chamado WOOP, a sigla em inglês para Desejo, Resultado, Obstáculo e Plano. Ele não descarta o sonho: usa o sonho como ponto de partida e o confronta com a realidade.",
    ),
    block("reference", {
      reference: "E7",
      finding:
        "Só visualizar o sucesso pode reduzir o esforço. Comparar o desejo com o obstáculo real e planejar a resposta é a base do método WOOP.",
    }),
    h3("W · Desejo (Wish)"),
    p(
      "Escolha um desejo importante e possível para as próximas semanas. Escreva em poucas palavras: “treinar três vezes por semana”.",
    ),
    h3("O · Resultado (Outcome)"),
    p(
      "Qual seria o melhor resultado de realizar esse desejo? Imagine por um momento, com detalhes: “dormir melhor e ter mais disposição à tarde”. Aqui a imaginação positiva entra, mas não para aí.",
    ),
    h3("O · Obstáculo (Obstacle)"),
    p(
      "O que, em você, mais atrapalha? Procure o obstáculo interno: um hábito, uma emoção, uma desculpa recorrente. “Chego cansado e decido treinar amanhã.” Imagine esse momento com o mesmo detalhe do resultado.",
    ),
    h3("P · Plano (Plan)"),
    p(
      "Escreva o que você fará quando o obstáculo aparecer, no formato “se… então…”: “se eu chegar cansado, então visto a roupa de treino e faço só 10 minutos”. Esse é o formato das intenções de implementação, que tiveram efeito médio a grande numa meta-análise de 94 testes.",
    ),
    block("reference", {
      reference: "E2",
      finding:
        "Planos no formato “quando… então…” aumentam a chance de executar uma meta. Na meta-análise de 2006 (94 testes, mais de 8 mil participantes), o efeito foi de tamanho médio a grande.",
    }),
    h2("Por que a ordem importa"),
    p(
      "O WOOP começa pelo desejo e pelo resultado e só depois vai para o obstáculo. A comparação entre o futuro desejado e o obstáculo presente é o que Oettingen chama de contraste mental. Ela ajuda a responder duas perguntas: vale a pena? E, se vale, o que exatamente preciso fazer quando a dificuldade chegar?",
    ),
    p(
      "Às vezes o exercício mostra que o desejo não é viável agora. Isso também é útil: liberar energia de uma meta irreal para investir em outra.",
    ),
    h2("Um exemplo completo"),
    ul([
      "**Desejo:** estudar inglês 20 minutos por dia.",
      "**Resultado:** conseguir assistir a uma aula da faculdade em inglês sem legenda até o meio do ano.",
      "**Obstáculo:** depois do jantar eu pego o celular e a noite acaba.",
      "**Plano:** se eu pegar o celular depois do jantar, então abro primeiro o app de inglês e faço uma lição.",
    ]),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escreva um desejo para as próximas semanas e o melhor resultado dele." },
        { id: blockId(), text: "Escreva o principal obstáculo interno: o que, em você, costuma atrapalhar." },
        { id: blockId(), text: "Escreva o plano: “se [obstáculo], então [ação pequena]”. Releia amanhã de manhã." },
      ],
    }),
    block("appCta", {
      title: "Do plano à missão",
      text: "Cadastre o “então” do seu WOOP como uma missão no app Armadura Mental, com lembrete no horário em que o obstáculo costuma aparecer.",
    }),
    h2("Resumo"),
    p(
      "Fantasiar com o sucesso pode dar a sensação de que a meta já foi cumprida e tirar energia de agir. Expectativas realistas ajudam. O WOOP junta os dois mundos: parte do desejo, encara o obstáculo e termina com um plano “se… então…”. Cinco minutos, uma folha de papel e uma meta que vale a pena.",
    ),
  ),
  faq: [
    {
      question: "Pensamento positivo faz mal?",
      answer:
        "Não de forma geral. Expectativas realistas de sucesso costumam ajudar. O que os experimentos de Oettingen mostraram é que fantasiar com o futuro ideal, sozinho, pode reduzir a energia e o esforço.",
    },
    {
      question: "O que significa WOOP?",
      answer:
        "É a sigla em inglês para Wish, Outcome, Obstacle e Plan: desejo, resultado, obstáculo e plano. O método foi criado pela psicóloga Gabriele Oettingen, da Universidade de Nova York.",
    },
    {
      question: "Quanto tempo leva para fazer um WOOP?",
      answer:
        "Cerca de cinco minutos. Basta escrever as quatro partes e reler o plano antes da situação em que o obstáculo costuma aparecer.",
    },
    {
      question: "Qual a diferença entre WOOP e “quando… então…”?",
      answer:
        "O plano “quando… então…” é a última etapa do WOOP. O WOOP acrescenta antes o contraste entre o desejo e o obstáculo, que ajuda a escolher o que planejar.",
    },
  ],
};
