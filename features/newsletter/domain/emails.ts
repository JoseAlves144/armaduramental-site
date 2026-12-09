import { escapeHtml } from "@/lib/text/html";
import type { EmailMessage } from "./ports";

export { escapeHtml };
import type { ListId } from "./subscriber";

/**
 * Textos dos e-mails transacionais (confirmação, boas-vindas com o material, exclusão de dados). Cada e-mail tem
 * versão HTML simples (tabela + estilos inline, o que os leitores de e-mail aceitam) e versão em texto puro.
 * Voz da marca: calma, direta, sem exclamações em sequência.
 */

const INK = "#1B2030";
const MUTED = "#5A6275";
const GOLD = "#E8B95A";
const GOLD_DEEP = "#6B4E1A";

interface Layout {
  preheader: string;
  title: string;
  paragraphs: string[];
  button?: { href: string; label: string };
  footer: string[];
}

function html({ preheader, title, paragraphs, button, footer }: Layout): string {
  const p = (text: string) =>
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${INK}">${escapeHtml(text)}</p>`;
  const cta = button
    ? `<p style="margin:24px 0"><a href="${escapeHtml(button.href)}" style="display:inline-block;background:${GOLD};color:#0B0E17;text-decoration:none;font-weight:600;padding:14px 24px;border-radius:6px;font-size:16px">${escapeHtml(button.label)}</a></p>
<p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:${MUTED}">Se o botão não funcionar, copie este endereço no navegador:<br><a href="${escapeHtml(button.href)}" style="color:${GOLD_DEEP};word-break:break-all">${escapeHtml(button.href)}</a></p>`
    : "";
  const foot = footer
    .map((line) => `<p style="margin:0 0 8px;font-size:12px;line-height:1.5;color:${MUTED}">${line}</p>`)
    .join("");
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background:#F2F4FA">
<span style="display:none;max-height:0;overflow:hidden">${escapeHtml(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2F4FA"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border-radius:8px"><tr><td style="padding:32px 28px;font-family:Georgia,'Times New Roman',serif">
<p style="margin:0 0 24px;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:${GOLD_DEEP}">Armadura Mental</p>
<h1 style="margin:0 0 20px;font-size:24px;line-height:1.3;font-weight:500;color:${INK}">${escapeHtml(title)}</h1>
${paragraphs.map(p).join("\n")}
${cta}
<hr style="border:none;border-top:1px solid #E3E6EF;margin:28px 0 20px">
${foot}
</td></tr></table>
</td></tr></table>
</body></html>`;
}

function text({ title, paragraphs, button, footer }: Layout): string {
  const unescape = (value: string) =>
    value
      .replaceAll("&quot;", '"')
      .replaceAll("&#39;", "'")
      .replaceAll("&lt;", "<")
      .replaceAll("&gt;", ">")
      .replaceAll("&amp;", "&");
  // Links do rodapé viram "rótulo (endereço)" para continuarem clicáveis no texto puro.
  const strip = (line: string) =>
    unescape(line.replace(/<a href="([^"]+)"[^>]*>([^<]*)<\/a>/g, "$2 ($1)").replace(/<[^>]+>/g, ""));
  return [
    "ARMADURA MENTAL",
    "",
    title,
    "",
    ...paragraphs.flatMap((paragraph) => [paragraph, ""]),
    ...(button ? [`${button.label}: ${button.href}`, ""] : []),
    "—",
    ...footer.map(strip),
  ].join("\n");
}

function build(to: string, subject: string, layout: Layout): EmailMessage {
  return { to, subject, html: html(layout), text: text(layout) };
}

export function confirmationEmail(to: string, confirmUrl: string, list: ListId = "newsletter"): EmailMessage {
  if (list === "app") return appConfirmationEmail(to, confirmUrl);
  return build(to, "Confirme seu e-mail para receber o Protocolo", {
    preheader: "Falta um clique para receber o Protocolo de 30 dias.",
    title: "Falta um passo.",
    paragraphs: [
      "Recebemos um pedido para inscrever este e-mail na carta da Armadura Mental.",
      "Confirme pelo botão abaixo e o Protocolo de 30 dias chega logo em seguida. O link vale por 48 horas.",
    ],
    button: { href: confirmUrl, label: "Confirmar meu e-mail" },
    footer: ["Não foi você? Ignore este e-mail: sem a confirmação, nada é enviado e o pedido é apagado em 30 dias."],
  });
}

export function welcomeEmail(to: string, downloadUrl: string, unsubscribeUrl: string): EmailMessage {
  return build(to, "Seu Protocolo de 30 dias chegou", {
    preheader: "O Protocolo está aqui. Comece pelo dia 1, hoje.",
    title: "Inscrição confirmada. O Protocolo é seu.",
    paragraphs: [
      "Um passo por dia, durante 30 dias. Não é preciso esperar segunda-feira nem janeiro: o dia 1 é o de hoje.",
      "Se falhar um dia, não recomece do zero. Volte no dia seguinte. Falhar faz parte do sistema.",
      "Aos domingos, você recebe uma carta com um método testado e a fonte de onde ele vem.",
    ],
    button: { href: downloadUrl, label: "Baixar o Protocolo (PDF)" },
    footer: [
      "O link de download vale por 30 dias.",
      `Não quer mais receber? <a href="${escapeHtml(unsubscribeUrl)}" style="color:${GOLD_DEEP}">Sair da lista</a> (um clique, sem perguntas).`,
    ],
  });
}

function appConfirmationEmail(to: string, confirmUrl: string): EmailMessage {
  return build(to, "Confirme seu e-mail para a lista do app", {
    preheader: "Falta um clique para entrar na lista do aplicativo Armadura Mental.",
    title: "Falta um passo.",
    paragraphs: [
      "Recebemos um pedido para incluir este e-mail na lista do aplicativo Armadura Mental.",
      "Confirme pelo botão abaixo. O link vale por 48 horas.",
    ],
    button: { href: confirmUrl, label: "Confirmar meu e-mail" },
    footer: ["Não foi você? Ignore este e-mail: sem a confirmação, nada é enviado e o pedido é apagado em 30 dias."],
  });
}

export function appWelcomeEmail(to: string, unsubscribeUrl: string, betaTester: boolean): EmailMessage {
  return build(to, "Você está na lista do app Armadura Mental", {
    preheader: "Avisamos quando o app chegar à Google Play.",
    title: "Pronto. Você está na lista do app.",
    paragraphs: [
      "O Armadura Mental transforma seus hábitos em atributos, níveis e uma armadura que evolui. Tudo fica no seu celular, criptografado.",
      betaTester
        ? "Você pediu para testar o beta. Quando o teste fechado na Google Play abrir, enviamos o convite para este e-mail. Ele precisa ser o da sua conta Google no celular Android."
        : "Avisamos por aqui quando o app chegar à Google Play. Só isso: sem spam.",
    ],
    footer: [
      `Não quer mais receber? <a href="${escapeHtml(unsubscribeUrl)}" style="color:${GOLD_DEEP}">Sair da lista</a> (um clique, sem perguntas).`,
    ],
  });
}

export function deletionEmail(to: string, deleteUrl: string): EmailMessage {
  return build(to, "Confirme a exclusão dos seus dados", {
    preheader: "Confirme para apagarmos seus dados da Armadura Mental.",
    title: "Confirme a exclusão dos seus dados.",
    paragraphs: [
      "Recebemos um pedido para excluir os dados deste e-mail da Armadura Mental (LGPD, art. 18).",
      "Ao confirmar, removemos seu e-mail da newsletter, da lista do app e do provedor de envio. Guardamos apenas o registro anônimo de que houve consentimento, como a lei exige para prova. O link vale por 24 horas.",
    ],
    button: { href: deleteUrl, label: "Excluir meus dados" },
    footer: ["Não foi você? Ignore este e-mail: nada será apagado."],
  });
}
