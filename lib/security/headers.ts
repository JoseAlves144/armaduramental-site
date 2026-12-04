/**
 * Cabeçalhos de segurança aplicados a todas as rotas (via `headers()` do next.config.ts).
 *
 * Por que CSP sem nonce: o site é estático (SSG + Cache Components). Nonce exige renderização dinâmica a cada
 * requisição, o que derruba o cache de CDN e o Lighthouse. A documentação do Next indica, para sites
 * estáticos, CSP sem nonce com 'unsafe-inline' em scripts (necessário para o bootstrap do React). O risco é
 * baixo porque o site não exibe HTML enviado por usuários. Ver docs/01-ARQUITETURA.md §7.
 *
 * Cada novo domínio externo (YouTube na S4, analytics na S3) entra aqui, com teste.
 *
 * Área "admin" (painel do Payload, só a equipe, sempre fora do Google): mesmas regras, mais as imagens do
 * Vercel Blob (miniaturas carregadas direto do armazenamento) e workers em blob: (editor de código do painel).
 */
const BLOB_STORAGE = "https://*.public.blob.vercel-storage.com";

export interface Header {
  key: string;
  value: string;
}

export interface SecurityOptions {
  isDev: boolean;
  indexable: boolean;
  area?: "site" | "admin";
}

export function buildCsp({ isDev, area = "site" }: Pick<SecurityOptions, "isDev" | "area">): string {
  const admin = area === "admin";
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    // 'unsafe-eval' só em desenvolvimento: o React usa eval para reconstruir stacks de erro.
    "script-src": ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:", ...(admin ? [BLOB_STORAGE] : [])],
    ...(admin ? { "worker-src": ["'self'", "blob:"] } : {}),
    "font-src": ["'self'"],
    "connect-src": ["'self'", ...(isDev ? ["ws:"] : [])],
    "frame-src": ["'none'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
  };
  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(" ")}`)
    .join("; ");
}

export function buildSecurityHeaders(options: SecurityOptions): Header[] {
  const headers: Header[] = [
    { key: "Content-Security-Policy", value: buildCsp(options) },
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
    },
  ];
  if (!options.indexable) {
    headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
  }
  return headers;
}
