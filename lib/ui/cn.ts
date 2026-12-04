/** Junta classes CSS ignorando valores falsos. Sem dependência (clsx/tailwind-merge não são necessários aqui). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
