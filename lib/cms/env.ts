/**
 * Variáveis do CMS. No computador há valores padrão (banco local de `npm run db`); na Vercel, faltar uma
 * delas derruba o build com uma mensagem clara, em vez de subir um site apontando para o banco errado.
 */
export const LOCAL_DATABASE_URL = "postgres://armadura:armadura-local@localhost:54329/armadura";
const LOCAL_SECRET = "somente-para-desenvolvimento-local-nao-usar-em-producao";

type Env = Partial<Record<string, string>>;

const isDeployed = (env: Env) => env.VERCEL === "1";

export function resolveDatabaseUrl(env: Env): string {
  if (env.DATABASE_URL) return env.DATABASE_URL;
  if (isDeployed(env)) throw new Error("DATABASE_URL não definida. Cadastre a URL do Neon nas variáveis da Vercel.");
  return LOCAL_DATABASE_URL;
}

/**
 * Para scripts (seed): diz em qual banco vai gravar, sem mostrar a senha, e recusa a URL colada errada
 * (ex.: o comando "psql '…'" que o Neon mostra, ou a URL entre aspas).
 */
export function describeDatabaseTarget(raw: string | undefined): string {
  if (!raw) return "banco LOCAL (seu computador, npm run db)";
  if (!/^postgres(ql)?:\/\//.test(raw)) {
    throw new Error(
      'A URL do banco precisa começar com postgresql:// — copie só a URL, sem "psql" e sem aspas (Neon > Connect).',
    );
  }
  let host: string;
  try {
    host = new URL(raw).hostname;
  } catch {
    throw new Error("A URL do banco está incompleta. Copie de novo a URL inteira no Neon (Connect).");
  }
  return host.endsWith(".neon.tech") ? `banco NEON (${host})` : `banco em ${host}`;
}

export function resolvePayloadSecret(env: Env): string {
  if (env.PAYLOAD_SECRET) {
    if (env.PAYLOAD_SECRET.length < 32) throw new Error("PAYLOAD_SECRET precisa ter pelo menos 32 caracteres.");
    return env.PAYLOAD_SECRET;
  }
  if (isDeployed(env)) throw new Error("PAYLOAD_SECRET não definida. Gere uma chave longa e cadastre na Vercel.");
  return LOCAL_SECRET;
}
