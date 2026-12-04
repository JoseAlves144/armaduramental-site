/**
 * `npm run tokens`        → regenera styles/tokens.css a partir de styles/tokens.json
 * `npm run tokens:check`  → falha (exit 1) se o CSS estiver desatualizado; usado no CI
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { generateTokensCss, tokenNames, type DesignTokens } from "../lib/design-tokens/generate.ts";

const root = new URL("../", import.meta.url);
const jsonPath = fileURLToPath(new URL("styles/tokens.json", root));
const cssPath = fileURLToPath(new URL("styles/tokens.css", root));

const tokens = JSON.parse(readFileSync(jsonPath, "utf8")) as DesignTokens;
const css = generateTokensCss(tokens);

if (process.argv.includes("--check")) {
  let current = "";
  try {
    current = readFileSync(cssPath, "utf8");
  } catch {
    // arquivo ausente conta como desatualizado
  }
  if (current.replace(/\r\n/g, "\n") !== css) {
    console.error("styles/tokens.css está desatualizado. Rode `npm run tokens` e faça commit.");
    process.exit(1);
  }
  console.log("tokens.css em dia.");
} else {
  writeFileSync(cssPath, css);
  console.log(`tokens.css gerado (${tokenNames(tokens.color).length} cores).`);
}
