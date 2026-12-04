import type { Field } from "payload";
import { slugify } from "@/lib/text/slugify";

/**
 * Campo de URL amigável. Preenchido a partir de `sourceField` enquanto estiver vazio; depois de publicado,
 * mudar o slug quebra links, então o painel avisa (e a coleção Redirect existe para isso).
 */
export const RESERVED_SLUGS = ["pagina", "_", "previa"];

export function slugField(sourceField = "title"): Field {
  return {
    name: "slug",
    label: "Endereço (slug)",
    type: "text",
    required: true,
    unique: true,
    index: true,
    // "pagina" é parte das URLs de paginação (/blog/habitos/pagina/2) e "_" é o parâmetro reserva do build.
    validate: (value: unknown) =>
      typeof value === "string" && RESERVED_SLUGS.includes(value)
        ? `O endereço "${value}" é reservado pelo site.`
        : true,
    admin: {
      position: "sidebar",
      description:
        "Gerado automaticamente. Evite mudar depois de publicar: links antigos quebram (crie um redirecionamento).",
    },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          const source =
            typeof value === "string" && value.trim() ? value : (data?.[sourceField] as string | undefined);
          return source ? slugify(source) : value;
        },
      ],
    },
  };
}
