/**
 * Atributos do app Armadura Mental (decisões de 2026-11-29: 8 atributos + Disciplina derivada).
 * O site usa os mesmos nomes nas etiquetas de categoria ("INT +"), como os carrosséis do Instagram.
 */
export const ATTRIBUTES = {
  disciplina: { label: "Disciplina", code: "DIS" },
  forca: { label: "Força", code: "FOR" },
  defesa: { label: "Defesa", code: "DEF" },
  espirito: { label: "Espírito", code: "ESP" },
  foco: { label: "Foco", code: "FOC" },
  agilidade: { label: "Agilidade", code: "AGI" },
  resistencia: { label: "Resistência", code: "RES" },
  inteligencia: { label: "Inteligência", code: "INT" },
  carisma: { label: "Carisma", code: "CAR" },
} as const;

export type Attribute = keyof typeof ATTRIBUTES;

/** Etiqueta curta usada nos badges e nas artes: "INT +". */
export function attributeTag(attribute: Attribute): string {
  return `${ATTRIBUTES[attribute].code} +`;
}
