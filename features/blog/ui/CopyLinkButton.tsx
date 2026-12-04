"use client";

import { useState } from "react";

/** Único trecho interativo do artigo: copia o link. Sem a API de área de transferência, o botão some. */
export function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        } catch {
          setCopied(false);
        }
      }}
      className="inline-flex min-h-11 items-center rounded-sm border border-line px-4 text-sm font-semibold hover:bg-surface-hover"
    >
      <span aria-live="polite">{copied ? "Link copiado" : "Copiar link"}</span>
    </button>
  );
}
