import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/ui/cn";

/**
 * Acordeão (FAQ) com <details>/<summary> nativos: funciona sem JavaScript, por teclado e com leitor de tela.
 * Na S2, o FAQ dos artigos gera também o JSON-LD FAQPage a partir dos mesmos itens.
 */
export interface AccordionItem {
  question: string;
  answer: ReactNode;
}

export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item) => (
        <details key={item.question} className="accordion group">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-semibold">
            <span>{item.question}</span>
            <ChevronDown
              aria-hidden
              className="accordion-icon duration-enter size-5 shrink-0 text-ink-muted transition-transform ease-forge"
              strokeWidth={1.75}
            />
          </summary>
          <div className="pb-5 text-ink-muted">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
