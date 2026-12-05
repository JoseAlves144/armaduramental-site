import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Tokens dos links enviados por e-mail (confirmar inscrição, sair da lista, baixar material, excluir dados).
 *
 * - `randomToken` + `hashToken`: token aleatório guardado só como hash no banco (quem lê o banco não consegue
 *   montar o link). Usado na confirmação da inscrição.
 * - `signToken` / `verifyToken`: dados + validade assinados com HMAC. Não precisam de banco. Cada finalidade usa
 *   uma chave derivada própria: um link de "sair da lista" nunca vale como link de "excluir dados".
 *
 * A chave mestra é o PAYLOAD_SECRET (já obrigatório em produção), então não há segredo novo para cadastrar.
 */

export type TokenPurpose = "confirmar" | "sair" | "baixar" | "excluir-dados" | "ip";

function deriveKey(secret: string, purpose: TokenPurpose): Buffer {
  return createHmac("sha256", secret).update(`armadura-mental:${purpose}`).digest();
}

const b64 = (data: Buffer | string) => Buffer.from(data).toString("base64url");

export function randomToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Hash do IP com chave secreta: permite limitar tentativas por origem sem guardar o IP. */
export function hashIp(ip: string, secret: string): string {
  return createHmac("sha256", deriveKey(secret, "ip")).update(ip).digest("hex").slice(0, 32);
}

interface Envelope<T> {
  d: T;
  /** Validade em milissegundos desde 1970. */
  e: number;
}

export function signToken<T>(data: T, secret: string, purpose: TokenPurpose, expiresAt: Date): string {
  const body = b64(JSON.stringify({ d: data, e: expiresAt.getTime() } satisfies Envelope<T>));
  const signature = b64(createHmac("sha256", deriveKey(secret, purpose)).update(body).digest());
  return `${body}.${signature}`;
}

/** Devolve os dados se a assinatura confere e o token não venceu; senão, `null`. Nunca lança erro. */
export function verifyToken<T>(token: string, secret: string, purpose: TokenPurpose, now = new Date()): T | null {
  if (typeof token !== "string" || token.length > 2048) return null;
  const [body, signature, extra] = token.split(".");
  if (!body || !signature || extra !== undefined) return null;

  const expected = createHmac("sha256", deriveKey(secret, purpose)).update(body).digest();
  const received = Buffer.from(signature, "base64url");
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) return null;

  try {
    const envelope = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Envelope<T>;
    if (typeof envelope.e !== "number" || envelope.e <= now.getTime()) return null;
    return envelope.d;
  } catch {
    return null;
  }
}
