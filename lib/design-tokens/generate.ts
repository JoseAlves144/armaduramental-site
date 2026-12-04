/**
 * Gera o CSS dos tokens a partir de `styles/tokens.json` (formato W3C Design Tokens).
 *
 * Saída: um bloco `@theme` do Tailwind v4. Cada token vira uma variável CSS em `:root` e, nos namespaces que o
 * Tailwind conhece, também vira classe utilitária (`bg-night`, `rounded-md`, `font-display`, `ease-forge`…).
 * A paleta padrão do Tailwind é removida (`--color-*: initial`): só existem as cores da marca.
 *
 * Código puro, sem dependências: roda com `node` (type stripping) no script e com Vitest nos testes.
 */

export interface Token {
  $type: string;
  $value: string;
  $description?: string;
}

export type TokenGroup = Record<string, Token>;

export interface DesignTokens {
  color: TokenGroup;
  radius: TokenGroup;
  font: TokenGroup;
  ease: TokenGroup;
  duration: TokenGroup;
  container: TokenGroup;
}

/** Grupo do JSON → prefixo da variável CSS (namespaces do tema do Tailwind v4). */
const NAMESPACES: Record<keyof DesignTokens, string> = {
  color: "color",
  radius: "radius",
  font: "font",
  ease: "ease",
  duration: "duration",
  container: "container",
};

const HEX = /^#[0-9A-F]{6}$/;
const NAME = /^[a-z][a-z0-9-]*$/;

/** Lança erro com a lista de problemas, para o build falhar cedo em vez de gerar CSS inválido. */
export function validateTokens(tokens: DesignTokens): void {
  const problems: string[] = [];
  for (const group of Object.keys(NAMESPACES) as (keyof DesignTokens)[]) {
    const entries = tokens[group];
    if (!entries || Object.keys(entries).length === 0) {
      problems.push(`grupo "${group}" ausente ou vazio`);
      continue;
    }
    for (const [name, token] of Object.entries(entries)) {
      if (!NAME.test(name)) problems.push(`${group}.${name}: nome deve ser kebab-case`);
      if (typeof token.$value !== "string" || token.$value.trim() === "") {
        problems.push(`${group}.${name}: $value vazio`);
      }
      if (group === "color" && !HEX.test(token.$value)) {
        problems.push(`${group}.${name}: cor deve ser #RRGGBB em maiúsculas (recebido ${token.$value})`);
      }
    }
  }
  if (problems.length > 0) throw new Error(`Tokens inválidos:\n- ${problems.join("\n- ")}`);
}

export function generateTokensCss(tokens: DesignTokens): string {
  validateTokens(tokens);
  const lines: string[] = [
    "/* ARQUIVO GERADO por scripts/build-tokens.ts a partir de styles/tokens.json. Não edite à mão. */",
    "",
    "@theme static {",
    "  --color-*: initial;",
    "  --color-white: #FFFFFF;",
    "  --color-black: #000000;",
  ];
  for (const group of Object.keys(NAMESPACES) as (keyof DesignTokens)[]) {
    lines.push("");
    for (const [name, token] of Object.entries(tokens[group])) {
      lines.push(`  --${NAMESPACES[group]}-${name}: ${token.$value};`);
    }
  }
  lines.push("}", "");
  return lines.join("\n");
}

/** Contraste WCAG entre duas cores #RRGGBB (usado nos testes da paleta). */
export function contrastRatio(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
