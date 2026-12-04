import { describe, expect, it } from "vitest";
import { countBlocks, countWords, readingMinutes, tableOfContents, type RichTextDocument } from "./rich-text";

const text = (value: string) => ({ type: "text", text: value, format: 0 });
const paragraph = (value: string) => ({ type: "paragraph", children: [text(value)] });
const heading = (tag: "h2" | "h3", value: string) => ({ type: "heading", tag, children: [text(value)] });

const doc = (...children: object[]): RichTextDocument => ({ root: { type: "root", children } as never });

describe("conteúdo do editor", () => {
  it("conta palavras ignorando pontuação solta", () => {
    expect(countWords("Um dia — de cada vez.")).toBe(5);
  });

  it("calcula o tempo de leitura a 200 palavras por minuto, mínimo 1", () => {
    expect(readingMinutes(doc(paragraph("curto")))).toBe(1);
    expect(readingMinutes(doc(paragraph(Array(1000).fill("palavra").join(" "))))).toBe(5);
  });

  it("gera o índice com H2/H3 e ids únicos sem acento", () => {
    const toc = tableOfContents(
      doc(heading("h2", "O que é hábito?"), paragraph("x"), heading("h3", "Método"), heading("h2", "Método")),
    );
    expect(toc).toEqual([
      { id: "o-que-e-habito", text: "O que é hábito?", level: 2 },
      { id: "metodo", text: "Método", level: 3 },
      { id: "metodo-2", text: "Método", level: 2 },
    ]);
  });

  it("conta blocos de um tipo (ex.: no máximo 1 CTA do app)", () => {
    const block = { type: "block", fields: { blockType: "appCta", title: "x" } };
    expect(countBlocks(doc(block, paragraph("x"), block), "appCta")).toBe(2);
  });
});
