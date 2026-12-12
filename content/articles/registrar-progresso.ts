import { block, blockId, doc, h2, h3, p, ul } from "@/lib/cms/lexical";
import type { SeedArticle } from "./types";

/**
 * Pauta 11/01/2027 · fontes E4 (Harkin et al., 2016: 138 estudos, 19.951 participantes; efeito maior com registro
 * físico ou público — conferido em 2026-12-12), E10 (sem número de registros) e E5 (efeito positivo, não mágico).
 * Gravado como RASCUNHO na produção.
 */
export const articleRegistrarProgresso: SeedArticle = {
  slug: "registrar-habitos-funciona",
  title: "Registrar hábitos funciona? O que a ciência diz sobre acompanhar o progresso",
  excerpt:
    "Uma meta-análise com 138 estudos mostrou que acompanhar o progresso aumenta a chance de atingir metas, e mais ainda quando o registro é escrito ou compartilhado.",
  category: "disciplina",
  tags: ["metas", "estudos", "formacao-de-habitos"],
  publishedAt: "2027-01-11T09:00:00.000Z",
  coverMotif: "curve",
  references: ["E4", "E10", "E5"],
  seo: {
    title: "Registrar hábitos funciona? O que a ciência diz",
    description:
      "Meta-análise com 138 estudos: monitorar o progresso ajuda a atingir metas, ainda mais com registro escrito ou público. Veja como registrar sem virar obsessão.",
  },
  body: doc(
    block("shortAnswer", {
      answer:
        "Sim. Uma meta-análise com 138 estudos e quase 20 mil participantes mostrou que acompanhar o progresso aumenta a chance de atingir metas. O efeito foi maior quando o progresso era registrado por escrito ou compartilhado com outras pessoas. O segredo é um registro simples, diário e revisado.",
    }),
    p(
      "Marcar um X no calendário parece pouco. Não é. Entre decidir mudar e mudar de fato, existe uma etapa que costuma ser ignorada: verificar, com regularidade, se você está fazendo o que decidiu. A pesquisa sobre metas chama isso de monitoramento do progresso.",
    ),
    h2("O que a meta-análise encontrou"),
    p(
      "Em 2016, Benjamin Harkin e colegas publicaram no _Psychological Bulletin_ uma meta-análise de 138 estudos, com 19.951 participantes. Todos testavam intervenções que levavam as pessoas a acompanhar o próprio progresso em metas como perder peso, fazer exercício ou mudar a alimentação.",
    ),
    p("Os resultados principais:"),
    ul([
      "**Monitorar o progresso aumentou a chance de atingir a meta.**",
      "**O efeito foi maior quando o progresso era registrado fisicamente**, por escrito, e não só pensado.",
      "**O efeito também foi maior quando o progresso era relatado ou tornado público.**",
    ]),
    block("reference", {
      reference: "E4",
      finding:
        "Monitorar o progresso aumenta a chance de atingir metas. O efeito foi maior quando o progresso era registrado fisicamente ou tornado público.",
    }),
    h2("Por que registrar ajuda"),
    h3("Mostra a distância real"),
    p(
      "Sem registro, a memória engana: uma semana boa parece um mês bom, e duas falhas parecem uma semana perdida. O registro mostra o que aconteceu de verdade, e é com essa informação que dá para ajustar o plano.",
    ),
    h3("Torna o progresso visível"),
    p(
      "Teresa Amabile e Steven Kramer estudaram diários de profissionais e concluíram que pequenos progressos visíveis estão entre os maiores motores de motivação no trabalho. Uma fileira de dias marcados é exatamente isso: progresso pequeno que dá para ver.",
    ),
    block("reference", {
      reference: "E10",
      finding:
        "Pequenos progressos visíveis estão entre os maiores motores de motivação no trabalho, segundo a pesquisa com diários de profissionais.",
    }),
    h3("Cria um momento de decisão"),
    p(
      "Abrir o registro no fim do dia obriga a uma pergunta simples: eu fiz? Se a resposta for não, ainda dá tempo de fazer o dia mínimo. O próprio ato de registrar vira um gatilho.",
    ),
    h2("Como registrar sem virar obsessão"),
    p("O registro precisa ser rápido o bastante para sobreviver aos dias ruins. Algumas regras práticas:"),
    ul([
      "**Registre poucos hábitos.** Três é um bom limite. Uma planilha com vinte colunas é abandonada em uma semana.",
      "**Use três marcas, não duas.** Fiz a versão ideal, fiz o dia mínimo, falhei. O dia mínimo conta: ele mantém o hábito vivo.",
      "**Registre no mesmo horário.** Prenda o registro a um gatilho fixo: “quando eu escovar os dentes à noite, então marco o dia”.",
      "**Revise uma vez por semana.** Dez minutos no domingo: o que funcionou, onde travei, o que muda.",
      "**Não puna a falha.** O registro serve para ajustar o plano, não para provar que você falhou.",
    ]),
    h2("Papel, planilha ou app?"),
    p(
      "O melhor registro é aquele que você mantém. O papel é simples e fica à vista. A planilha permite ver tendências. O app lembra você na hora e faz as contas sozinho. A pesquisa não aponta um formato vencedor: o que importa é registrar de forma concreta e com frequência.",
    ),
    p(
      "Quanto a pontos, níveis e conquistas, as revisões de estudos sobre gamificação mostram efeito positivo, mas não mágico, e que depende do contexto e de quem usa. Eles podem ajudar a manter o registro interessante; não substituem o plano.",
    ),
    block("reference", {
      reference: "E5",
      finding:
        "Revisões de estudos mostram que a gamificação tem efeito positivo, mas não mágico, e que depende do contexto e de quem usa.",
    }),
    h2("Compartilhar ajuda?"),
    p(
      "A meta-análise encontrou efeito maior quando o progresso era relatado ou tornado público. Isso não exige expor a vida nas redes: contar a um amigo, a um grupo pequeno ou postar um check-in semanal já cria esse compromisso. Escolha o nível de exposição com que você se sente confortável.",
    ),
    block("dailyMission", {
      title: "Na prática: missão de hoje",
      steps: [
        { id: blockId(), text: "Escolha até três hábitos para registrar." },
        { id: blockId(), text: "Escolha o formato (papel, planilha ou app) e o horário fixo do registro." },
        { id: blockId(), text: "Marque hoje. No domingo, faça a primeira revisão de dez minutos." },
      ],
    }),
    block("appCta", {
      title: "O registro no app",
      text: "No app Armadura Mental, cada missão cumprida vira XP e aparece no Calendário de Aventuras e nos gráficos da semana, do mês e do ano. Falhar um dia zera só a sequência, nunca o progresso.",
    }),
    h2("Resumo"),
    p(
      "Registrar funciona: acompanhar o progresso aumenta a chance de atingir metas, especialmente quando o registro é escrito ou compartilhado. Mantenha o registro pequeno, diário e preso a um gatilho, conte o dia mínimo como vitória e revise uma vez por semana.",
    ),
  ),
  faq: [
    {
      question: "Registrar hábitos realmente ajuda?",
      answer:
        "Sim. Uma meta-análise de 2016 com 138 estudos e 19.951 participantes mostrou que monitorar o progresso aumenta a chance de atingir metas.",
    },
    {
      question: "É melhor registrar no papel ou no celular?",
      answer:
        "O formato importa menos do que a constância. O efeito foi maior quando o registro era físico, ou seja, feito de verdade e não só pensado. Use o formato que você consegue manter todo dia.",
    },
    {
      question: "Preciso compartilhar meu progresso?",
      answer:
        "Não é obrigatório, mas ajuda: o efeito foi maior quando o progresso era relatado ou tornado público. Contar a uma pessoa ou a um grupo pequeno já conta.",
    },
    {
      question: "O que fazer quando eu falho?",
      answer:
        "Registre a falha e volte no dia seguinte com o dia mínimo. O registro serve para ajustar o plano, não para punir.",
    },
  ],
};
