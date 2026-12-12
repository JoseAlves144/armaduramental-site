/** Primeiro elemento focável da página: leva direto ao conteúdo, pulando o menu (WCAG 2.4.1). */
export function SkipLink({ targetId = "conteudo" }: { targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="fixed top-3 left-3 z-50 -translate-y-24 rounded-sm bg-accent px-4 py-3 font-semibold text-on-accent transition-transform focus:translate-y-0 print:hidden"
    >
      Pular para o conteúdo
    </a>
  );
}
