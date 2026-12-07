import { describe, expect, it } from "vitest";
import {
  bookByline,
  bookHref,
  citedBooks,
  groupByAttribute,
  normalizeRating,
  ratingLabel,
  toParagraphs,
  type BookSummary,
} from "./book";

const book = (slug: string, attribute: BookSummary["attribute"]): BookSummary => ({
  slug,
  title: slug,
  author: "Autor",
  year: 2000,
  theme: "tema",
  attribute,
});

describe("livros", () => {
  it("endereço do livro fica em /biblioteca", () => {
    expect(bookHref({ slug: "garra" })).toBe("/biblioteca/garra");
  });

  it("aceita só notas inteiras de 1 a 5", () => {
    expect(normalizeRating(4)).toBe(4);
    for (const invalid of [0, 6, 3.5, null, undefined, "4"]) expect(normalizeRating(invalid)).toBeUndefined();
    expect(ratingLabel(4)).toBe("Nota 4 de 5");
  });

  it("obras antigas mostram o ano aproximado", () => {
    expect(bookByline({ author: "James Clear", year: 2018 })).toBe("James Clear (2018)");
    expect(bookByline({ author: "Marco Aurélio", year: 180 })).toBe("Marco Aurélio (c. 180)");
  });

  it("separa parágrafos por linha em branco", () => {
    expect(toParagraphs("Um\ncontinua.\n\n  Dois.  \n\n\n")).toEqual(["Um continua.", "Dois."]);
    expect(toParagraphs(null)).toEqual([]);
  });

  it("agrupa por atributo na ordem do app e omite grupos vazios", () => {
    const groups = groupByAttribute([book("a", "foco"), book("b", "disciplina"), book("c", "foco")]);
    expect(groups.map((g) => [g.label, g.books.map((b) => b.slug)])).toEqual([
      ["Disciplina", ["b"]],
      ["Foco", ["a", "c"]],
    ]);
  });
});

describe("livros citados", () => {
  it("segue a ordem do artigo e ignora livros não publicados", () => {
    const published = [book("a", "foco"), book("b", "foco")];
    expect(citedBooks(["b", "rascunho", "a"], published).map((b) => b.slug)).toEqual(["b", "a"]);
    expect(citedBooks(undefined, published)).toEqual([]);
  });
});
