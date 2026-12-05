import { describe, expect, it } from "vitest";
import { buildRobots, PRIVATE_PATHS } from "@/lib/seo/robots";
import { createSiteConfig, DEFAULT_SITE_URL, resolveIndexable, resolveShowFullSite, resolveSiteUrl } from "./config";

describe("resolveSiteUrl", () => {
  it("usa o domínio oficial por padrão", () => {
    expect(resolveSiteUrl({})).toBe(DEFAULT_SITE_URL);
    expect(DEFAULT_SITE_URL).toBe("https://www.armaduramental.com");
  });

  it("respeita NEXT_PUBLIC_SITE_URL e remove barra final", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://exemplo.com.br/" })).toBe("https://exemplo.com.br");
  });

  it("em preview da Vercel usa a URL do deploy", () => {
    expect(resolveSiteUrl({ VERCEL_ENV: "preview", VERCEL_URL: "am-abc.vercel.app" })).toBe(
      "https://am-abc.vercel.app",
    );
  });
});

describe("resolveIndexable", () => {
  it("fica fora do Google por padrão (site em construção)", () => {
    expect(resolveIndexable({})).toBe(false);
  });

  it("indexa produção quando a flag é ligada", () => {
    expect(resolveIndexable({ SITE_INDEXABLE: "true", VERCEL_ENV: "production" })).toBe(true);
  });

  it("nunca indexa preview, mesmo com a flag ligada", () => {
    expect(resolveIndexable({ SITE_INDEXABLE: "true", VERCEL_ENV: "preview" })).toBe(false);
  });
});

describe("resolveShowFullSite", () => {
  it("mostra o site completo localmente e no CI", () => {
    expect(resolveShowFullSite({})).toBe(true);
  });

  it("mostra o site completo nos previews da Vercel", () => {
    expect(resolveShowFullSite({ VERCEL_ENV: "preview" })).toBe(true);
  });

  it("na produção mostra só 'em construção' até o lançamento", () => {
    expect(resolveShowFullSite({ VERCEL_ENV: "production" })).toBe(false);
    expect(resolveShowFullSite({ VERCEL_ENV: "production", SITE_INDEXABLE: "true" })).toBe(true);
  });
});

describe("buildRobots", () => {
  it("bloqueia tudo enquanto não indexável", () => {
    const robots = buildRobots(createSiteConfig({}));
    expect(robots.rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(robots.sitemap).toBeUndefined();
  });

  it("após o lançamento libera o site, bloqueia áreas privadas e aponta o sitemap", () => {
    const robots = buildRobots(createSiteConfig({ SITE_INDEXABLE: "true" }));
    expect(robots.rules).toEqual({ userAgent: "*", allow: "/", disallow: [...PRIVATE_PATHS] });
    expect(robots.sitemap).toBe(`${DEFAULT_SITE_URL}/sitemap.xml`);
  });
});
