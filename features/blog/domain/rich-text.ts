import { slugify } from "@/lib/text/slugify";

/**
 * Formato do conteúdo do editor (Lexical serializado em JSON, como o Payload grava no banco).
 * Só os nós que o editor do artigo permite. Funções puras: índice, texto corrido e tempo de leitura.
 */
export interface LexicalNode {
  type: string;
  children?: LexicalNode[];
  [key: string]: unknown;
}

export interface LexicalText extends LexicalNode {
  type: "text";
  text: string;
  /** Máscara de bits do Lexical: 1 negrito, 2 itálico, 4 tachado, 8 sublinhado, 16 código. */
  format: number;
}

export interface LexicalHeading extends LexicalNode {
  type: "heading";
  tag: "h2" | "h3" | "h4";
}

export interface LexicalBlockNode extends LexicalNode {
  type: "block";
  fields: { blockType: string; id?: string; [key: string]: unknown };
}

export interface RichTextDocument {
  root: LexicalNode;
}

export const TEXT_FORMAT = { bold: 1, italic: 2, strikethrough: 4, underline: 8, code: 16 } as const;

export function plainText(node: LexicalNode | undefined): string {
  if (!node) return "";
  if (node.type === "text") return (node as LexicalText).text;
  if (node.type === "linebreak") return "\n";
  if (node.type === "block") return blockPlainText(node as LexicalBlockNode);
  const separator = node.type === "root" ? "\n\n" : "";
  return (node.children ?? []).map(plainText).join(separator);
}

/** Texto dos blocos que é lido pela pessoa (conta no tempo de leitura). */
function blockPlainText(node: LexicalBlockNode): string {
  const { fields } = node;
  const strings: string[] = [];
  for (const value of Object.values(fields)) {
    if (typeof value === "string" && value !== fields.blockType && value !== fields.id) strings.push(value);
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item && typeof item === "object") {
          strings.push(...Object.values(item).filter((v): v is string => typeof v === "string" && v.length > 20));
        }
      }
    }
  }
  return strings.join(" ");
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter((word) => /\p{L}|\p{N}/u.test(word)).length;
}

/** 200 palavras por minuto (leitura atenta de texto técnico em português), mínimo de 1 minuto. */
export const WORDS_PER_MINUTE = 200;

export function readingMinutes(document: RichTextDocument | null | undefined, extraText = ""): number {
  const words = countWords(`${plainText(document?.root)} ${extraText}`);
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

/**
 * Índice a partir dos H2/H3. Ids estáveis e únicos ("metodo", "metodo-2"), os mesmos que o renderizador usa
 * (por isso o renderizador chama `headingIds` com o mesmo documento).
 */
export function tableOfContents(document: RichTextDocument | null | undefined): TocEntry[] {
  const entries: TocEntry[] = [];
  const ids = headingIds(document);
  for (const node of document?.root.children ?? []) {
    if (node.type !== "heading") continue;
    const tag = (node as LexicalHeading).tag;
    if (tag !== "h2" && tag !== "h3") continue;
    entries.push({ id: ids.get(node) ?? "", text: plainText(node).trim(), level: tag === "h2" ? 2 : 3 });
  }
  return entries;
}

export function headingIds(document: RichTextDocument | null | undefined): Map<LexicalNode, string> {
  const ids = new Map<LexicalNode, string>();
  const used = new Map<string, number>();
  for (const node of document?.root.children ?? []) {
    if (node.type !== "heading") continue;
    const base = slugify(plainText(node), 60) || "secao";
    const count = (used.get(base) ?? 0) + 1;
    used.set(base, count);
    ids.set(node, count === 1 ? base : `${base}-${count}`);
  }
  return ids;
}

export function countBlocks(document: RichTextDocument | null | undefined, blockType: string): number {
  let count = 0;
  const visit = (node: LexicalNode) => {
    if (node.type === "block" && (node as LexicalBlockNode).fields.blockType === blockType) count += 1;
    node.children?.forEach(visit);
  };
  if (document) visit(document.root);
  return count;
}
