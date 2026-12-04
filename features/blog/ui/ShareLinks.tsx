import { CopyLinkButton } from "./CopyLinkButton";

/** Compartilhar com links simples (sem SDK de rede social: privacidade e desempenho). Doc 03. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const text = encodeURIComponent(`${title} ${url}`);
  const encodedUrl = encodeURIComponent(url);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${text}` },
    { label: "X", href: `https://x.com/intent/post?text=${text}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="text-sm font-semibold text-ink-muted">Compartilhar:</p>
      <CopyLinkButton url={url} />
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          rel="noopener noreferrer"
          target="_blank"
          className="inline-flex min-h-11 items-center rounded-sm border border-line px-4 text-sm font-semibold hover:bg-surface-hover"
        >
          {link.label}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      ))}
    </div>
  );
}
