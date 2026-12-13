/**
 * Referências científicas VERIFICADAS (espelho de ArmaduraMental-Marca/08_Documentacao/REFERENCIAS-VERIFICADAS.md).
 * O bloco "Referência científica" do editor só oferece estas opções: é impossível citar uma fonte fora da lista.
 * Para acrescentar uma fonte, primeiro ela entra no documento da Marca; depois aqui (com teste).
 *
 * `checkedAt`: data em que um número citado foi conferido na fonte original. Sem data, o texto não deve
 * citar números exatos dessa referência (regra da Marca).
 */
export interface VerifiedReference {
  id: string;
  authors: string;
  year: number;
  title: string;
  source: string;
  /** Como citar no texto corrido (voz da marca). */
  howToCite: string;
  /** Limites que o texto precisa respeitar. */
  caveat?: string;
  /** DOI ou URL estável da publicação, quando houver. */
  url?: string;
  checkedAt?: string;
}

export const VERIFIED_REFERENCES = [
  {
    id: "E1",
    authors: "Lally, van Jaarsveld, Potts & Wardle",
    year: 2010,
    title: "How are habits formed: Modelling habit formation in the real world",
    source: "European Journal of Social Psychology, 40(6)",
    howToCite:
      "Um estudo da University College London acompanhou voluntários e encontrou mediana de 66 dias, com enorme variação.",
    caveat:
      "É MEDIANA, não média. 96 voluntários, 82 analisados; 18 a 254 dias. “21 dias” é mito. Perder um dia isolado não comprometeu a formação do hábito. O grupo de exercício levou cerca de 1,5 vez o tempo dos grupos de comer/beber (conferido em 2026-12-12).",
    url: "https://doi.org/10.1002/ejsp.674",
    checkedAt: "2026-12-04",
  },
  {
    id: "E2",
    authors: "Gollwitzer; Gollwitzer & Sheeran",
    year: 1999,
    title: "Implementation intentions (1999) · meta-análise (2006)",
    source: "American Psychologist, 54(7) · Advances in Experimental Social Psychology, 38",
    howToCite: "Planos do tipo “quando… então…” têm efeito consistente em dezenas de estudos.",
    caveat:
      "Meta-análise 2006 conferida em 2026-12-12: 94 testes independentes, 8.461 participantes, efeito médio a grande (d = 0,65). Não transformar d em porcentagem.",
    url: "https://doi.org/10.1037/0003-066X.54.7.493",
    checkedAt: "2026-12-12",
  },
  {
    id: "E3",
    authors: "Dai, Milkman & Riis",
    year: 2014,
    title: "The fresh start effect: Temporal landmarks motivate aspirational behavior",
    source: "Management Science, 60(10)",
    howToCite: "Pesquisadores da Wharton chamam isso de efeito recomeço.",
    url: "https://doi.org/10.1287/mnsc.2014.1901",
    checkedAt: "2026-12-04",
  },
  {
    id: "E4",
    authors: "Harkin et al.",
    year: 2016,
    title: "Does monitoring goal progress promote goal attainment? A meta-analysis of the experimental evidence",
    source: "Psychological Bulletin, 142(2)",
    howToCite: "Uma meta-análise mostrou que monitorar o progresso aumenta as chances de atingir a meta.",
    caveat:
      "Conferido em 2026-12-12 (resumo e comunicado da APA): 138 estudos, 19.951 participantes; efeito maior quando o progresso é registrado fisicamente ou tornado público.",
    url: "https://doi.org/10.1037/bul0000025",
    checkedAt: "2026-12-12",
  },
  {
    id: "E5",
    authors: "Hamari, Koivisto & Sarsa",
    year: 2014,
    title: "Does gamification work? A literature review of empirical studies on gamification",
    source: "47th Hawaii International Conference on System Sciences (HICSS)",
    howToCite: "Revisões mostram efeito positivo, mas não mágico.",
    caveat:
      "Conferido em 2026-12-12: revisão de 24 estudos empíricos; efeitos positivos, mas muito dependentes do contexto e de quem usa. Não prometer que funciona para todos.",
    url: "https://doi.org/10.1109/HICSS.2014.377",
    checkedAt: "2026-12-12",
  },
  {
    id: "E6",
    authors: "Kaushal & Rhodes",
    year: 2015,
    title: "Exercise habit formation in new gym members: a longitudinal study",
    source: "Journal of Behavioral Medicine, 38",
    howToCite: "Num estudo com novos alunos de academia…",
    caveat:
      "Conferido em 2026-12-12 (resumo na PubMed): 111 novos alunos de academia, 12 semanas; pelo menos 4 treinos por semana durante 6 semanas foi o mínimo para formar o hábito; constância, exercício simples, ambiente e prazer previram o hábito. Amostra específica.",
    url: "https://doi.org/10.1007/s10865-015-9640-7",
    checkedAt: "2026-12-12",
  },
  {
    id: "E7",
    authors: "Oettingen",
    year: 2014,
    title: "Rethinking Positive Thinking (livro) e estudos de contraste mental (WOOP)",
    source: "Current (Penguin Random House)",
    howToCite: "Gabriele Oettingen, psicóloga da NYU, mostrou que só visualizar o sucesso pode reduzir o esforço.",
  },
  {
    id: "E11",
    authors: "Kappes & Oettingen",
    year: 2011,
    title: "Positive fantasies about idealized futures sap energy",
    source: "Journal of Experimental Social Psychology, 47(4)",
    howToCite:
      "Em experimentos de laboratório, imaginar o futuro ideal reduziu a energia (medida pela pressão arterial sistólica) e o esforço.",
    caveat:
      "Fantasia positiva não é expectativa positiva: expectativas realistas de sucesso ajudam. Há estudos posteriores que não confirmam tudo; não dizer que otimismo faz mal.",
    url: "https://doi.org/10.1016/j.jesp.2011.02.003",
    checkedAt: "2026-12-12",
  },
  {
    id: "E8",
    authors: "Hagger et al.",
    year: 2016,
    title: "A multilab preregistered replication of the ego-depletion effect",
    source: "Perspectives on Psychological Science, 11(4)",
    howToCite: "A ciência revisou a ideia de força de vontade como bateria.",
    url: "https://doi.org/10.1177/1745691616652873",
    checkedAt: "2026-12-04",
  },
  {
    id: "E9",
    authors: "Mark, Gudith & Klocke",
    year: 2008,
    title: "The cost of interrupted work: more speed and stress",
    source: "CHI 2008",
    howToCite: "Pesquisa de Gloria Mark (UC Irvine).",
    caveat:
      "Conferido em 2026-12-12: quem foi interrompido terminou as tarefas mais rápido, sem perder qualidade, mas com mais estresse, frustração, pressão de tempo e esforço, já depois de 20 minutos. O número “23 minutos para retomar o foco” NÃO vem deste artigo; não atribuir.",
    url: "https://doi.org/10.1145/1357054.1357072",
    checkedAt: "2026-12-12",
  },
  {
    id: "E10",
    authors: "Amabile & Kramer",
    year: 2011,
    title: "The Progress Principle (livro)",
    source: "Harvard Business Review Press",
    howToCite: "Pequenos progressos visíveis são o maior motor de motivação no trabalho.",
    caveat: "Conferir o número de registros diários antes de citá-lo.",
  },
] as const satisfies readonly VerifiedReference[];

export type ReferenceId = (typeof VERIFIED_REFERENCES)[number]["id"];

export function findReference(id: string): VerifiedReference | undefined {
  return VERIFIED_REFERENCES.find((reference) => reference.id === id);
}

/** "Lally, van Jaarsveld, Potts & Wardle (2010). How are habits formed… European Journal of Social Psychology, 40(6)." */
export function formatReference(reference: VerifiedReference): string {
  return `${reference.authors} (${reference.year}). ${reference.title}. ${reference.source}.`;
}
