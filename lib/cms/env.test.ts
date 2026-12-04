import { describe, expect, it } from "vitest";
import { LOCAL_DATABASE_URL, resolveDatabaseUrl, resolvePayloadSecret } from "./env";

describe("variáveis do CMS", () => {
  it("usa o banco local no computador", () => {
    expect(resolveDatabaseUrl({})).toBe(LOCAL_DATABASE_URL);
  });

  it("exige banco e segredo na Vercel", () => {
    expect(() => resolveDatabaseUrl({ VERCEL: "1" })).toThrow(/DATABASE_URL/);
    expect(() => resolvePayloadSecret({ VERCEL: "1" })).toThrow(/PAYLOAD_SECRET/);
  });

  it("recusa segredo curto", () => {
    expect(() => resolvePayloadSecret({ PAYLOAD_SECRET: "curto" })).toThrow(/32/);
  });
});
