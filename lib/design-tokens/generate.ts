/**
 * Gera o CSS dos tokens a partir de `styles/tokens.json` (formato W3C Design Tokens).
 *
 * Saída:
 * 1. Um bloco `@theme static` do Tailwind v4. Cada token vira variável CSS em `:root` e, nos namespaces que o
 *    Tailwind conhece, também vira classe utilitária (`bg-canvas`, `rounded-md`, `font-display`, `ease-forge`…).
 *    A paleta padrão do Tailwind é removida (`--color-*: initial`): só existem as cores da marca.
 * 2. Os tokens do grupo `theme` (semânticos: fundo, texto, acento…) também viram classes de cor. O valor
 *    padrão é o do tema escuro; o do tema claro (decisão D6) vem de `$extensions["am.light"]` e é aplicado por
 *    `@media (prefers-color-scheme: light)`. Componentes usam SÓ os tokens semânticos, para funcionar nos dois.
 *
 * Valores podem referenciar a paleta: `"{color.night}"`.
 *
 * Código puro, sem dependências: roda com `node` (type stripping) no script e com Vitest nos testes.
 */

export interface Token {
  $type: string;
  $value: string;
  $description?: string;
  $extensions?: { "am.light"?: string };
}

export type TokenGroup = Record<string, Token>;

export interface DesignTokens {
  color: TokenGroup;
  theme: TokenGroup;
  radius: TokenGroup;
  font: TokenGroup;
  ease: TokenGroup;
  duration: TokenGroup;
  container: TokenGroup;
}

export type ColorMode = "dark" | "light";

/** Grupo do JSON → prefixo da variável CSS (namespaces do tema do Tailwind v4). */
const NAMESPACES: Record<keyof DesignTokens, string> = {
  color: "color",
  theme: "color",
  radius: "radius",
  font: "font",
  ease: "ease",
  duration: "duration",
  container: "container",
};

const GROUPS = Object.keys(NAMESPACES) as (keyof DesignTokens)[];
const HEX = /^#[0-9A-F]{6}$/;
const NAME = /^[a-z][a-z0-9-]*$/;
const REF = /^\{color\.([a-z0-9-]+)\}$/;

/** Nomes dos tokens de um grupo, ignorando metadados do formato W3C (chaves com "$", ex.: "$description"). */
export function tokenNames(group: TokenGroup | undefined): string[] {
  return Object.keys(group ?? {}).filter((key) => !key.startsWith("$"));
}

/** Resolve `"{color.night}"` para o HEX da paleta; HEX literal passa direto. */
export function resolveColor(tokens: Pick<DesignTokens, "color">, value: string): string {
  const ref = REF.exec(value);
  if (!ref) return value;
  const target = tokens.color[ref[1]];
  if (!target) throw new Error(`Referência inexistente: ${value}`);
  return target.$value;
}

/** Cor HEX final de um token semântico num modo (usado pelos testes de contraste e pelo gerador). */
export function themeColor(tokens: DesignTokens, name: string, mode: ColorMode): string {
  const token = tokens.theme[name];
  if (!token) throw new Error(`Token semântico inexistente: ${name}`);
  const raw = mode === "light" ? (token.$extensions?.["am.light"] ?? token.$value) : token.$value;
  return resolveColor(tokens, raw);
}

/** Lança erro com a lista de problemas, para o build falhar cedo em vez de gerar CSS inválido. */
export function validateTokens(tokens: DesignTokens): void {
  const problems: string[] = [];
  const checkColor = (where: string, value: string | undefined) => {
    if (value === undefined) return;
    try {
      const hex = resolveColor(tokens, value);
      if (!HEX.test(hex)) problems.push(`${where}: cor deve ser #RRGGBB em maiúsculas (recebido ${value})`);
    } catch (error) {
      problems.push(`${where}: ${(error as Error).message}`);
    }
  };

  for (const group of GROUPS) {
    const entries = tokens[group];
    if (!entries || tokenNames(entries).length === 0) {
      problems.push(`grupo "${group}" ausente ou vazio`);
      continue;
    }
    for (const name of tokenNames(entries)) {
      const token = entries[name];
      if (!NAME.test(name)) problems.push(`${group}.${name}: nome deve ser kebab-case`);
      if (typeof token.$value !== "string" || token.$value.trim() === "") {
        problems.push(`${group}.${name}: $value vazio`);
        continue;
      }
      if (group === "color") checkColor(`${group}.${name}`, token.$value);
      if (group === "theme") {
        if (tokens.color?.[name]) problems.push(`theme.${name}: nome colide com a paleta`);
        if (!token.$extensions?.["am.light"]) problems.push(`theme.${name}: falta o valor do tema claro`);
        checkColor(`theme.${name}`, token.$value);
        checkColor(`theme.${name} (claro)`, token.$extensions?.["am.light"]);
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
    "  --color-transparent: transparent;",
    "  --color-current: currentColor;",
  ];
  for (const group of GROUPS) {
    lines.push("");
    for (const name of tokenNames(tokens[group])) {
      const value = group === "theme" ? themeColor(tokens, name, "dark") : tokens[group][name].$value;
      lines.push(`  --${NAMESPACES[group]}-${name}: ${value};`);
    }
  }
  lines.push("}", "", "@media (prefers-color-scheme: light) {", "  :root {", "    color-scheme: light;");
  for (const name of tokenNames(tokens.theme)) {
    lines.push(`    --color-${name}: ${themeColor(tokens, name, "light")};`);
  }
  lines.push("  }", "}", "");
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
