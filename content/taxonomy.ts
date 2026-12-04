import type { Attribute } from "@/types/attribute";

/** Categorias do blog (doc 02): cada uma fortalece um atributo do app. */
export const seedCategories: { slug: string; name: string; attribute: Attribute; description: string }[] = [
  {
    slug: "disciplina",
    name: "Disciplina",
    attribute: "disciplina",
    description: "Sistemas para fazer o que precisa ser feito, mesmo sem vontade.",
  },
  {
    slug: "habitos",
    name: "Hábitos",
    attribute: "disciplina",
    description: "Como hábitos se formam, se mantêm e se recuperam depois de uma falha.",
  },
  {
    slug: "produtividade",
    name: "Produtividade",
    attribute: "foco",
    description: "Foco, planejamento e execução, sem culto à ocupação.",
  },
  {
    slug: "saude",
    name: "Saúde",
    attribute: "forca",
    description: "Sono, movimento e energia como base da disciplina.",
  },
  {
    slug: "carreira",
    name: "Carreira",
    attribute: "carisma",
    description: "Crescimento profissional construído com constância.",
  },
  {
    slug: "tecnologia",
    name: "Tecnologia",
    attribute: "inteligencia",
    description: "Ferramentas a serviço dos seus hábitos, e não o contrário.",
  },
  {
    slug: "ia",
    name: "IA",
    attribute: "inteligencia",
    description: "Inteligência artificial aplicada a estudo e rotina, com senso crítico.",
  },
  {
    slug: "psicologia",
    name: "Psicologia",
    attribute: "inteligencia",
    description: "O que a pesquisa sobre comportamento diz, inclusive quando ela se revisa.",
  },
  {
    slug: "leitura",
    name: "Leitura",
    attribute: "inteligencia",
    description: "Livros que sustentam o método, com o que ensinam e onde exageram.",
  },
  {
    slug: "financas",
    name: "Finanças",
    attribute: "carisma",
    description: "Hábitos financeiros simples e sustentáveis.",
  },
  {
    slug: "gamificacao",
    name: "Gamificação",
    attribute: "espirito",
    description: "Progresso visível, níveis e conquistas: o que funciona e o que não.",
  },
  {
    slug: "estudos",
    name: "Estudos",
    attribute: "foco",
    description: "Métodos de estudo testados, para provas e para a vida.",
  },
];

export const seedTags: { slug: string; name: string }[] = [
  { slug: "formacao-de-habitos", name: "Formação de hábitos" },
  { slug: "estudos", name: "Estudos científicos" },
  { slug: "autocontrole", name: "Autocontrole" },
  { slug: "metas", name: "Metas" },
  { slug: "ano-novo", name: "Ano-novo" },
];
