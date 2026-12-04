import { describe, expect, it } from "vitest";
import { buildCsp, buildSecurityHeaders } from "./headers";

const get = (headers: { key: string; value: string }[], key: string) => headers.find((h) => h.key === key)?.value;

describe("buildCsp", () => {
  it("em produção não permite eval nem iframes, objetos ou embutir o site", () => {
    const csp = buildCsp({ isDev: false });
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).toContain("frame-src 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("form-action 'self'");
  });

  it("em desenvolvimento libera eval e websocket para o hot reload", () => {
    const csp = buildCsp({ isDev: true });
    expect(csp).toContain("'unsafe-eval'");
    expect(csp).toContain("connect-src 'self' ws:");
  });

  it("não carrega fontes de terceiros (fontes são self-hosted)", () => {
    expect(buildCsp({ isDev: false })).toContain("font-src 'self'");
  });

  it("só o painel aceita imagens do Vercel Blob e workers; nenhum dos dois libera eval", () => {
    const site = buildCsp({ isDev: false });
    const admin = buildCsp({ isDev: false, area: "admin" });
    expect(site).not.toContain("blob.vercel-storage.com");
    expect(admin).toContain("img-src 'self' data: blob: https://*.public.blob.vercel-storage.com");
    expect(admin).toContain("worker-src 'self' blob:");
    expect(admin).not.toContain("unsafe-eval");
  });
});

describe("buildSecurityHeaders", () => {
  it("envia os cabeçalhos básicos de segurança", () => {
    const headers = buildSecurityHeaders({ isDev: false, indexable: true });
    expect(get(headers, "X-Content-Type-Options")).toBe("nosniff");
    expect(get(headers, "X-Frame-Options")).toBe("DENY");
    expect(get(headers, "Strict-Transport-Security")).toMatch(/max-age=\d+/);
    expect(get(headers, "Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(get(headers, "Permissions-Policy")).toContain("camera=()");
  });

  it("marca noindex enquanto o site não é indexável", () => {
    expect(get(buildSecurityHeaders({ isDev: false, indexable: false }), "X-Robots-Tag")).toBe("noindex, nofollow");
    expect(get(buildSecurityHeaders({ isDev: false, indexable: true }), "X-Robots-Tag")).toBeUndefined();
  });
});
