/**
 * Roda um comando com variáveis de ambiente extras, igual no Windows, macOS e Linux (sem cross-env).
 * Uso: node scripts/run-with-env.ts NOME=valor [NOME=valor…] -- comando argumentos
 */
import { spawnSync } from "node:child_process";

const separator = process.argv.indexOf("--");
const assignments = process.argv.slice(2, separator);
const [command, ...args] = process.argv.slice(separator + 1);
if (separator === -1 || !command) {
  console.error("Uso: node scripts/run-with-env.ts NOME=valor -- comando");
  process.exit(2);
}
const env = { ...process.env };
for (const assignment of assignments) {
  const [name, ...value] = assignment.split("=");
  if (name) env[name] = value.join("=");
}
const result = spawnSync(command, args, { stdio: "inherit", env, shell: process.platform === "win32" });
process.exit(result.status ?? 1);
