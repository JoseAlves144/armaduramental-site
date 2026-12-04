"use client"; // Limites de erro precisam ser Client Components (convenção do Next).

import { useEffect } from "react";
import { buttonClasses } from "@/components/ui/Button";

/** Erro inesperado numa página: texto humano + tentar de novo (doc 03, estados obrigatórios). */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="conteudo" className="container-page flex flex-1 flex-col items-start justify-center py-24">
      <h1 className="max-w-[20ch] text-[clamp(1.75rem,4vw,2.75rem)] font-bold">
        Algo deu errado ao carregar esta página.
      </h1>
      <p className="mt-4 max-w-[52ch] text-ink-muted">Não foi você. Tente de novo em instantes.</p>
      <button type="button" onClick={() => retry()} className={buttonClasses({ className: "mt-8" })}>
        Tentar de novo
      </button>
    </main>
  );
}
