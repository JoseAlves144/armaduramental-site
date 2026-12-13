import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Rodada de fevereiro · fontes E6 (Kaushal & Rhodes, 2015 — resumo conferido na PubMed em 2026-12-12: 111 novos
 * alunos, 12 semanas, ≥ 4 treinos/semana por 6 semanas como mínimo; constância, simplicidade, ambiente e prazer
 * previram o hábito; amostra específica), E1 e E2. Sem conselho médico. Gravado como RASCUNHO na produção.
 */
export const articleAcademia: SeedArticle = {
  slug: "como-nao-desistir-da-academia",
  title: "Como não desistir da academia: o que um estudo com novos alunos mostrou",
  excerpt:
    "Um estudo acompanhou 111 novos alunos de academia por 12 semanas. Constância, treino simples, ambiente e prazer previram quem formou o hábito.",
  category: "saude",
  tags: ["formacao-de-habitos", "estudos", "metas"],
  publishedAt: "2027-02-01T09:00:00.000Z",
  coverMotif: "shield",
  references: ["E6", "E1", "E2"],
  seo: {
    title: "Como não desistir da academia: o que a ciência mostra",
    description:
      "Estudo com 111 novos alunos: treinar 4 vezes por semana por 6 semanas foi o mínimo para formar o hábito. Veja o que mais ajudou e como aplicar.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Num estudo com 111 novos alunos de academia, treinar pelo menos quatro vezes por semana durante seis semanas foi o mínimo para o exercício virar hábito. O que mais ajudou a formar o hábito: constância, treinos simples, um ambiente favorável e gostar do que se faz.",
    }),
    p(
      "A academia é um dos lugares onde a diferença entre começar e continuar fica mais visível. A matrícula é fácil; a terceira semana é difícil. Um estudo canadense acompanhou exatamente esse começo e mediu o que separa quem cria o hábito de quem para.",
    ),
    h2("O estudo"),
    p(
      "Navin Kaushal e Ryan Rhodes, da Universidade de Victoria, acompanharam 111 pessoas que tinham acabado de se matricular numa academia. Durante 12 semanas, os participantes responderam questionários sobre quanto treinavam e o quanto o exercício já parecia automático. O trabalho foi publicado em 2015 no _Journal of Behavioral Medicine_.",
    ),
    block("reference", {
      reference: "E6",
      finding:
        "Em novos alunos de academia, treinar pelo menos quatro vezes por semana durante seis semanas foi o mínimo para formar o hábito. Constância, exercícios simples, ambiente e prazer previram a formação do hábito.",
    }),
    p(
      "Um cuidado: é um grupo específico, de pessoas que já tinham decidido entrar numa academia. Os números servem como referência, não como regra para todo mundo.",
    ),
    h2("O que mais pesou"),
    p("Os autores testaram o que previa o crescimento do hábito ao longo das semanas. Quatro fatores apareceram:"),
    ul([
      "**Constância:** treinar com regularidade, no mesmo ritmo, mais do que treinar muito de vez em quando.",
      "**Simplicidade:** rotinas de exercício menos complexas formaram hábito com mais facilidade.",
      "**Ambiente:** um contexto que facilita ir treinar.",
      "**Prazer:** achar o exercício agradável, e não só útil.",
    ]),
    p(
      "A conclusão prática dos próprios autores para treinadores é direta: manter os exercícios divertidos e simples para quem está começando, e focar na constância.",
    ),
    h2("Seis semanas não é o fim"),
    p(
      "Seis semanas foi o mínimo observado nesse grupo, não a linha de chegada. No estudo da University College London sobre formação de hábitos, quem escolheu um exercício levou cerca de uma vez e meia mais tempo para chegar ao automatismo do que quem escolheu um hábito de comer ou beber, e a mediana geral foi de 66 dias.",
    ),
    block("reference", {
      reference: "E1",
      finding:
        "A mediana até a automaticidade foi de 66 dias, com variação de 18 a 254 dias. Perder um dia isolado não comprometeu a formação do hábito.",
    }),
    h2("Como aplicar"),
    h3("1. Combine a frequência antes da intensidade"),
    p(
      "Para quem está começando, quatro treinos curtos por semana valem mais do que dois treinos longos e exaustivos. A meta das primeiras semanas é aparecer, não bater recorde.",
    ),
    h3("2. Simplifique o treino"),
    p(
      "Uma ficha curta, que você já sabe fazer de cabeça, reduz o esforço de começar. Aumente a complexidade depois, quando ir à academia já não exigir decisão.",
    ),
    h3("3. Prepare o ambiente e o gatilho"),
    p(
      "Deixe a mochila pronta na noite anterior, escolha uma academia no caminho e escreva o gatilho: “quando eu sair do trabalho, então vou direto para a academia”. Planos assim tiveram efeito médio a grande numa meta-análise de 94 testes.",
    ),
    block("reference", {
      reference: "E2",
      finding:
        "Planos no formato “quando… então…” aumentam a chance de executar uma meta. Na meta-análise de 2006 (94 testes, mais de 8 mil participantes), o efeito foi de tamanho médio a grande.",
    }),
    h3("4. Procure o que você gosta"),
    p(
      "Se você detesta esteira, não comece pela esteira. Musculação, aula coletiva, natação, luta: o prazer foi um dos fatores que previram o hábito. Escolher algo de que você gosta não é falta de disciplina; é estratégia.",
    ),
    h3("5. Tenha um dia mínimo"),
    p(
      "No dia ruim, o dia mínimo pode ser ir à academia e fazer dez minutos. Manter a constância importa mais do que o treino perfeito, e perder um dia isolado não desfaz o processo.",
    ),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escolha quatro dias fixos de treino para as próximas seis semanas." },
        { id: blockId(), text: "Escreva o gatilho de cada dia: “quando ___, então vou para a academia”." },
        { id: blockId(), text: "Defina o dia mínimo (ex.: 10 minutos) e deixe a mochila pronta hoje à noite." },
      ],
    }),
    block("appCta", {
      title: "Treino como missão",
      text: "No app Armadura Mental, cada treino fortalece o atributo Força. A Jornada mostra suas semanas de constância, e falhar um dia zera só a sequência, nunca o progresso.",
    }),
    p(
      "_Este artigo é educativo e não substitui orientação médica ou de um profissional de educação física. Se você tem alguma condição de saúde, converse com um profissional antes de começar._",
    ),
    h2("Resumo"),
    p(
      "Para não desistir da academia, priorize constância, treinos simples, um ambiente que facilite e uma atividade de que você goste. No estudo com novos alunos, quatro treinos por semana durante seis semanas foi o mínimo para formar o hábito, e o processo costuma continuar depois disso.",
    ),
  ),
  faq: [
    {
      question: "Quanto tempo leva para criar o hábito de ir à academia?",
      answer:
        "Num estudo com 111 novos alunos, treinar pelo menos quatro vezes por semana durante seis semanas foi o mínimo para formar o hábito. Para muita gente, leva mais tempo.",
    },
    {
      question: "É melhor treinar pouco e sempre ou muito de vez em quando?",
      answer:
        "Para formar o hábito, constância pesou mais. Treinos curtos e frequentes ajudam a tornar o exercício automático.",
    },
    {
      question: "E se eu não gostar de musculação?",
      answer:
        "Procure outra atividade. Achar o exercício agradável foi um dos fatores que previram a formação do hábito no estudo.",
    },
  ],
};
