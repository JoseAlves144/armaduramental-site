import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { letterEmail, letters } from "../content/letters";
import { site } from "../lib/site/config";

/**
 * Gera o HTML (e o texto puro, para conferência) de cada carta em out/cartas/, para colar na campanha da Brevo
 * (Campanhas > Criar > editor "Colar o seu código"). Uso: `npm run cartas`.
 */
const dir = join(process.cwd(), "out", "cartas");
mkdirSync(dir, { recursive: true });
for (const letter of letters) {
  const base = join(dir, `carta-${letter.number}`);
  const email = letterEmail(letter, site.url);
  writeFileSync(`${base}.html`, email.html);
  writeFileSync(`${base}.txt`, email.text);
  console.log(`Carta nº ${letter.number}: ${letter.title} → ${base}.html`);
}
