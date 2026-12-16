import { describe, expect, it } from "vitest";
import { block, doc, inline, p } from "./lexical";

describe("construtor do editor", () => {
  it("converte **negrito** e _itálico_ nos códigos de formato do Lexical", () => {
    expect(inline("um **forte** e _leve_").map((n) => [n.text, n.format])).toEqual([
      ["um ", 0],
      ["forte", 1],
      [" e ", 0],
      ["leve", 2],
    ]);
  });

  it("monta documento com bloco no formato do Payload", () => {
    const d = doc(p("oi"), block("shortAnswer", { answer: "x" }));
    expect(d.root.children[1]).toMatchObject({ type: "block", fields: { blockType: "shortAnswer", answer: "x" } });
    expect((d.root.children[1] as { fields: { id: string } }).fields.id).toMatch(/^[0-9a-f]{24}$/);
  });
});

describe("links na marcação inline", () => {
  it("gera o nó de link do editor, com texto antes e depois", () => {
    const nodes = inline("Leia [o artigo](/blog/habitos/x) hoje");
    expect(nodes.map((node) => node.type)).toEqual(["text", "link", "text"]);
    expect(nodes[1]).toMatchObject({ fields: { url: "/blog/habitos/x", linkType: "custom", newTab: false } });
  });

  it("não transforma colchetes sem endereço válido", () => {
    expect(inline("[nota] (sem link)").map((node) => node.type)).toEqual(["text"]);
  });
});
