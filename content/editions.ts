/**
 * Carta de EXEMPLO para o arquivo da newsletter (S6). Só o seed grava, e só em banco local ou de CI
 * (scripts/seed.ts): na produção as edições são as cartas reais, coladas no painel depois de enviadas.
 */
const text = (value: string, format = 0) => ({
  type: "text",
  text: value,
  format,
  detail: 0,
  mode: "normal",
  style: "",
  version: 1,
});
const paragraph = (...children: object[]) => ({
  type: "paragraph",
  children,
  direction: "ltr",
  format: "",
  indent: 0,
  textFormat: 0,
  version: 1,
});

export const exampleEdition = {
  number: 1,
  slug: "carta-de-exemplo",
  title: "Carta de exemplo: o dia que não conta",
  sentAt: "2026-12-06T15:00:00.000Z",
  excerpt: "Exemplo do arquivo da carta (só aparece no computador e nos testes).",
  body: {
    root: {
      type: "root",
      direction: "ltr" as const,
      format: "" as const,
      indent: 0,
      version: 1,
      children: [
        paragraph(text("Esta é uma carta de exemplo, usada só no computador e nos testes automáticos.")),
        paragraph(
          text("Falhar um dia "),
          text("não desfaz", 1),
          text(" o hábito: o que importa é voltar no dia seguinte."),
        ),
      ],
    },
  },
};
