/**
 * Brasão da marca: escudo + elmo (opção B, mesma da foto de perfil do Instagram).
 * Vetor idêntico ao de ArmaduraMental-Marca/07_Automacoes/gerador-artes/arte.html.
 * Equivalente no app: ArmorCrest (core/ui/crest).
 *
 * Decorativo por padrão (aria-hidden). Passe `title` quando o brasão carregar significado sozinho.
 */
interface CrestProps {
  className?: string;
  title?: string;
}

export function Crest({ className, title }: CrestProps) {
  const labelled = Boolean(title);
  return (
    <svg
      viewBox="0 0 100 118"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {labelled ? <title>{title}</title> : null}
      <path
        d="M50 4 L92 18 V58 C92 86 72 104 50 114 C28 104 8 86 8 58 V18 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <path
        d="M50 26 C63 26 71 36 71 51 V74 C71 81 67 86 61 89 L58 78 C57 75 55 74 53 74 V60 C57 58 62 58 66 59 L66 53 C60 51 55 51 50 52 C45 51 40 51 34 53 L34 59 C38 58 43 58 47 60 V74 C45 74 43 75 42 78 L39 89 C33 86 29 81 29 74 V51 C29 36 37 26 50 26 Z"
        fill="currentColor"
      />
    </svg>
  );
}
