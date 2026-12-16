import { randomBytes } from "node:crypto";

/**
 * Construtor do formato do editor (Lexical serializado), para escrever conteúdo inicial em código legível
 * (scripts/seed.ts) em vez de JSON cru. Marcação inline mínima: **negrito**, _itálico_ e [link](url).
 * O resultado é idêntico ao que o editor do painel grava.
 */
type Node = Record<string, unknown>;

const base = { format: "", indent: 0, version: 1, direction: "ltr" as const };

export function inline(markup: string): Node[] {
  const nodes: Node[] = [];
  const pattern = /\*\*(.+?)\*\*|_(.+?)_|\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g;
  let last = 0;
  for (const match of markup.matchAll(pattern)) {
    if (match.index > last) nodes.push(text(markup.slice(last, match.index)));
    if (match[1] !== undefined) nodes.push(text(match[1], 1));
    else if (match[2] !== undefined) nodes.push(text(match[2], 2));
    else nodes.push(link(match[3] ?? "", match[4] ?? ""));
    last = match.index + match[0].length;
  }
  if (last < markup.length) nodes.push(text(markup.slice(last)));
  return nodes;
}

function text(value: string, format = 0): Node {
  return { type: "text", detail: 0, format, mode: "normal", style: "", text: value, version: 1 };
}

/** Link do editor (LinkFeature do Payload): `[rótulo](https://…)` ou `[rótulo](/caminho)`. */
function link(label: string, url: string): Node {
  return {
    ...base,
    type: "link",
    version: 3,
    fields: { linkType: "custom", newTab: false, url },
    children: [text(label)],
  };
}

export const p = (markup: string): Node => ({
  ...base,
  type: "paragraph",
  textFormat: 0,
  textStyle: "",
  children: inline(markup),
});
export const h2 = (markup: string): Node => ({ ...base, type: "heading", tag: "h2", children: inline(markup) });
export const h3 = (markup: string): Node => ({ ...base, type: "heading", tag: "h3", children: inline(markup) });
export const quote = (markup: string): Node => ({ ...base, type: "quote", children: inline(markup) });

function list(kind: "bullet" | "number", items: string[]): Node {
  return {
    ...base,
    type: "list",
    listType: kind,
    start: 1,
    tag: kind === "bullet" ? "ul" : "ol",
    children: items.map((item, index) => ({ ...base, type: "listitem", value: index + 1, children: inline(item) })),
  };
}
export const ul = (items: string[]) => list("bullet", items);
export const ol = (items: string[]) => list("number", items);

/** Id no formato que o Payload usa para blocos (24 caracteres hexadecimais). */
export const blockId = () => randomBytes(12).toString("hex");

export function block(blockType: string, fields: Record<string, unknown>): Node {
  return { type: "block", version: 2, format: "", fields: { id: blockId(), blockName: "", blockType, ...fields } };
}

export function doc(...children: Node[]) {
  return { root: { ...base, type: "root", children } };
}
