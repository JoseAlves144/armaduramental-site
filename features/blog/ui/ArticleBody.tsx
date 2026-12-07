import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { findReference, formatReference } from "@/lib/references/verified";
import { canLink } from "@/lib/site/links";
import {
  headingIds,
  TEXT_FORMAT,
  type LexicalBlockNode,
  type LexicalHeading,
  type LexicalNode,
  type LexicalText,
  type RichTextDocument,
} from "../domain/rich-text";

/**
 * Renderiza o texto do editor (Lexical) como HTML semântico, no servidor e sem JavaScript no navegador.
 * Só os nós que o editor do artigo permite; qualquer nó desconhecido mostra apenas o texto (nunca quebra).
 */
export function ArticleBody({ document }: { document: RichTextDocument }) {
  const ids = headingIds(document);
  return <div className="article-prose">{renderChildren(document.root, ids)}</div>;
}

type Ids = Map<LexicalNode, string>;

function renderChildren(node: LexicalNode, ids: Ids): ReactNode {
  return node.children?.map((child, index) => <RichNode key={index} node={child} ids={ids} />);
}

function RichNode({ node, ids }: { node: LexicalNode; ids: Ids }): ReactNode {
  switch (node.type) {
    case "text":
      return <FormattedText node={node as LexicalText} />;
    case "linebreak":
      return <br />;
    case "paragraph":
      return <p>{renderChildren(node, ids)}</p>;
    case "heading": {
      const Tag = (node as LexicalHeading).tag === "h3" ? "h3" : "h2";
      return <Tag id={ids.get(node)}>{renderChildren(node, ids)}</Tag>;
    }
    case "list": {
      const ordered = (node as { listType?: string }).listType === "number";
      const List = ordered ? "ol" : "ul";
      return <List>{renderChildren(node, ids)}</List>;
    }
    case "listitem":
      return <li>{renderChildren(node, ids)}</li>;
    case "quote":
      return <blockquote>{renderChildren(node, ids)}</blockquote>;
    case "horizontalrule":
      return <hr />;
    case "link":
    case "autolink":
      return <RichLink node={node}>{renderChildren(node, ids)}</RichLink>;
    case "block":
      return <RichBlock node={node as LexicalBlockNode} />;
    default:
      return <>{renderChildren(node, ids)}</>;
  }
}

function FormattedText({ node }: { node: LexicalText }) {
  let content: ReactNode = node.text;
  if (node.format & TEXT_FORMAT.code) content = <code>{content}</code>;
  if (node.format & TEXT_FORMAT.italic) content = <em>{content}</em>;
  if (node.format & TEXT_FORMAT.bold) content = <strong>{content}</strong>;
  if (node.format & TEXT_FORMAT.underline) content = <u>{content}</u>;
  if (node.format & TEXT_FORMAT.strikethrough) content = <s>{content}</s>;
  return content;
}

function RichLink({ node, children }: { node: LexicalNode; children: ReactNode }) {
  const fields = (node.fields ?? {}) as { url?: string; newTab?: boolean };
  const url = fields.url ?? "";
  // Só http(s), caminhos internos e e-mail: nada de "javascript:" vindo do editor.
  if (!/^(https?:\/\/|\/|#|mailto:)/.test(url)) return <>{children}</>;
  const external = /^https?:\/\//.test(url);
  return (
    <a href={url} {...(external ? { rel: "noopener noreferrer", target: fields.newTab ? "_blank" : undefined } : {})}>
      {children}
    </a>
  );
}

function RichBlock({ node }: { node: LexicalBlockNode }) {
  const fields = node.fields as Record<string, unknown>;
  switch (fields.blockType) {
    case "shortAnswer":
      return (
        <aside aria-label="Resposta curta" className="article-callout border-l-4 border-accent bg-surface">
          <p className="text-sm font-semibold tracking-[0.06em] text-ink-muted uppercase">Resposta curta</p>
          <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink">{String(fields.answer ?? "")}</p>
        </aside>
      );
    case "reference": {
      const reference = findReference(String(fields.reference ?? ""));
      if (!reference) return null;
      return (
        <figure className="article-callout border border-line bg-canvas-deep">
          <figcaption className="text-sm font-semibold tracking-[0.06em] text-ink-muted uppercase">
            Referência científica
          </figcaption>
          <p className="mt-2 text-ink">{String(fields.finding ?? "")}</p>
          <p className="mt-3 text-sm text-ink-muted">
            {reference.url ? (
              <a href={reference.url} rel="noopener noreferrer">
                {formatReference(reference)}
              </a>
            ) : (
              formatReference(reference)
            )}
          </p>
        </figure>
      );
    }
    case "dailyMission": {
      const steps = (fields.steps as { text: string }[] | undefined) ?? [];
      return (
        <section
          aria-label={String(fields.title ?? "Missão de hoje")}
          className="article-callout border border-line bg-surface"
        >
          <p className="font-display font-semibold text-accent">{String(fields.title ?? "Missão de hoje")}</p>
          <ol className="mission-steps mt-3">
            {steps.map((step, index) => (
              <li key={index}>{step.text}</li>
            ))}
          </ol>
        </section>
      );
    }
    case "appCta":
      return (
        <aside
          aria-label="Aplicativo Armadura Mental"
          className="article-callout border border-line bg-gradient-to-br from-surface to-canvas-deep"
        >
          <p className="font-display text-lg font-semibold">{String(fields.title ?? "")}</p>
          <p className="mt-2 text-ink-muted">{String(fields.text ?? "")}</p>
          {canLink("/aplicativo") ? (
            <div className="mt-4">
              <Button href="/aplicativo" variant="secondary">
                Conhecer o app
              </Button>
            </div>
          ) : null}
        </aside>
      );
    case "embed": {
      const url = String(fields.url ?? "");
      if (!/^https:\/\/(www\.)?(instagram\.com|youtube\.com|youtu\.be)\//.test(url)) return null;
      const network = url.includes("instagram") ? "Instagram" : "YouTube";
      // Sem script de terceiros (privacidade + desempenho): um cartão com link. O player leve chega na S4.
      return (
        <p className="article-callout border border-line">
          <a href={url} rel="noopener noreferrer">
            Ver no {network}: {String(fields.caption ?? "")}
          </a>
        </p>
      );
    }
    default:
      return null;
  }
}
