/**
 * "Quanto tempo leva para formar um hábito?" → "quanto-tempo-leva-para-formar-um-habito".
 * URLs em português, minúsculas, sem acento (doc 02). Usado no CMS (slug automático) e nos ids dos títulos.
 */
export function slugify(text: string, maxLength = 80): string {
  const slug = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (slug.length <= maxLength) return slug;
  const cut = slug.slice(0, maxLength);
  return cut.includes("-") ? cut.slice(0, cut.lastIndexOf("-")) : cut;
}
