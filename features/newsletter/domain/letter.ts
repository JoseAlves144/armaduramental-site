import { doc, h2, ol, p, ul } from "@/lib/cms/lexical";
import { escapeHtml } from "@/lib/text/html";

/**
 * Carta de domingo escrita em código (uma fonte só): vira o e-mail colado na campanha da Brevo e a edição do
 * arquivo em /newsletter/edicoes. Marcação inline: **negrito**, _itálico_ e [rótulo](endereço).
 */
export type LetterBlock = { p: string } | { h2: string } | { ul: string[] };

export interface Letter {
  number: number;
  slug: string;
  /** Assunto do e-mail e título da edição (até 110 caracteres). */
  title: string;
  /** Texto curto que aparece ao lado do assunto na caixa de entrada. */
  preheader: string;
  /** Resumo da edição no site (até 240 caracteres). */
  excerpt: string;
  /** Domingo do envio, 8h em Brasília (ISO). */
  sentAt: string;
  blocks: LetterBlock[];
  /** A ação do dia, em passos curtos. */
  action: string[];
  /** Artigo completo indicado no fim da carta (caminho no site). */
  article: { href: string; label: string };
}

export const LETTER_SIGNATURE = "José Alves, Armadura Mental";

const INK = "#1B2030";
const MUTED = "#5A6275";
const GOLD = "#E8B95A";
const GOLD_DEEP = "#6B4E1A";

/** Marcação inline → HTML de e-mail (o texto é escapado antes; links relativos ganham o domínio do site). */
function inlineHtml(markup: string, siteUrl: string): string {
  return escapeHtml(markup)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, url: string) => {
      const href = url.startsWith("/") ? `${siteUrl}${url}` : url;
      return `<a href="${href}" style="color:${GOLD_DEEP}">${label}</a>`;
    });
}

/** Marcação inline → texto puro (links viram "rótulo (endereço)"). */
function inlineText(markup: string, siteUrl: string): string {
  return markup
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/_(.+?)_/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, url: string) =>
      url.startsWith("/") ? `${label} (${siteUrl}${url})` : `${label} (${url})`,
    );
}

/**
 * HTML da campanha (tabela + estilos inline). `{{ unsubscribe }}` é a etiqueta de descadastro da própria Brevo:
 * quem sai pela carta sai da lista no provedor.
 */
export function letterEmailHtml(letter: Letter, siteUrl: string): string {
  const para = (markup: string) =>
    `<p style="margin:0 0 16px;font-size:17px;line-height:1.65;color:${INK}">${inlineHtml(markup, siteUrl)}</p>`;
  const body = letter.blocks
    .map((block) => {
      if ("p" in block) return para(block.p);
      if ("h2" in block)
        return `<h2 style="margin:28px 0 12px;font-size:20px;line-height:1.35;font-weight:600;color:${INK}">${inlineHtml(block.h2, siteUrl)}</h2>`;
      return `<ul style="margin:0 0 16px;padding-left:22px;font-size:17px;line-height:1.65;color:${INK}">${block.ul
        .map((item) => `<li style="margin:0 0 8px">${inlineHtml(item, siteUrl)}</li>`)
        .join("")}</ul>`;
    })
    .join("\n");
  const action = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;background:#FBF6EA;border-left:4px solid ${GOLD};border-radius:4px"><tr><td style="padding:18px 20px">
<p style="margin:0 0 10px;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:${GOLD_DEEP}">A ação de hoje</p>
<ol style="margin:0;padding-left:20px;font-size:16px;line-height:1.6;color:${INK}">${letter.action
    .map((step) => `<li style="margin:0 0 6px">${inlineHtml(step, siteUrl)}</li>`)
    .join("")}</ol></td></tr></table>`;
  const articleUrl = `${siteUrl}${letter.article.href}`;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(letter.title)}</title></head>
<body style="margin:0;padding:0;background:#F2F4FA">
<span style="display:none;max-height:0;overflow:hidden">${escapeHtml(letter.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2F4FA"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:8px"><tr><td style="padding:36px 30px;font-family:Georgia,'Times New Roman',serif">
<p style="margin:0 0 6px;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:${GOLD_DEEP}">Armadura Mental · Carta nº ${letter.number}</p>
<h1 style="margin:0 0 24px;font-size:26px;line-height:1.3;font-weight:500;color:${INK}">${escapeHtml(letter.title)}</h1>
${body}
${action}
<p style="margin:24px 0"><a href="${articleUrl}" style="display:inline-block;background:${GOLD};color:#0B0E17;text-decoration:none;font-weight:600;padding:14px 22px;border-radius:6px;font-size:16px">${escapeHtml(letter.article.label)}</a></p>
<p style="margin:24px 0 0;font-size:17px;line-height:1.65;color:${INK}">Até domingo que vem,<br>${escapeHtml(LETTER_SIGNATURE)}</p>
<hr style="border:none;border-top:1px solid #E3E6EF;margin:28px 0 20px">
<p style="margin:0 0 8px;font-size:12px;line-height:1.5;color:${MUTED}">Você recebe esta carta porque se inscreveu em armaduramental.com e confirmou pelo e-mail. Responda esta mensagem para falar com a gente.</p>
<p style="margin:0;font-size:12px;line-height:1.5;color:${MUTED}">Não quer mais receber? <a href="{{ unsubscribe }}" style="color:${GOLD_DEEP}">Sair da lista</a> (um clique, sem perguntas).</p>
</td></tr></table>
</td></tr></table>
</body></html>`;
}

/** Versão em texto puro da carta (para conferência e leitores de e-mail sem HTML). */
export function letterEmailText(letter: Letter, siteUrl: string): string {
  const lines: string[] = [`ARMADURA MENTAL · CARTA Nº ${letter.number}`, "", letter.title, ""];
  for (const block of letter.blocks) {
    if ("p" in block) lines.push(inlineText(block.p, siteUrl), "");
    else if ("h2" in block) lines.push(inlineText(block.h2, siteUrl).toUpperCase(), "");
    else lines.push(...block.ul.map((item) => `- ${inlineText(item, siteUrl)}`), "");
  }
  lines.push("A AÇÃO DE HOJE", ...letter.action.map((step, i) => `${i + 1}. ${inlineText(step, siteUrl)}`), "");
  lines.push(`${letter.article.label}: ${siteUrl}${letter.article.href}`, "", "Até domingo que vem,", LETTER_SIGNATURE);
  return lines.join("\n");
}

/** Texto da edição no arquivo do site (editor do painel), igual ao da carta enviada, sem rodapé de e-mail. */
export function letterEditionBody(letter: Letter) {
  const blocks = letter.blocks.map((block) => {
    if ("p" in block) return p(block.p);
    if ("h2" in block) return h2(block.h2);
    return ul(block.ul);
  });
  return doc(
    ...blocks,
    h2("A ação de hoje"),
    ol(letter.action),
    p(`[${letter.article.label}](${letter.article.href})`),
    p(`Até domingo que vem,`),
    p(`_${LETTER_SIGNATURE}_`),
  );
}
