import { describe, expect, it } from "vitest";
import { describeDatabaseTarget, LOCAL_DATABASE_URL, resolveDatabaseUrl, resolvePayloadSecret } from "./env";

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

  it("seed mostra o banco de destino sem a senha", () => {
    expect(describeDatabaseTarget(undefined)).toMatch(/LOCAL/);
    const neon = describeDatabaseTarget(
      "postgresql://u:SENHA@ep-abc-123.sa-east-1.aws.neon.tech/neondb?sslmode=require",
    );
    expect(neon).toBe("banco NEON (ep-abc-123.sa-east-1.aws.neon.tech)");
    expect(neon).not.toContain("SENHA");
  });

  it.each(["psql 'postgresql://u:p@h.neon.tech/db'", "'postgresql://u:p@h.neon.tech/db'", "neondb"])(
    "seed recusa URL colada errada: %s",
    (raw) => expect(() => describeDatabaseTarget(raw)).toThrow(/postgresql:\/\//),
  );
});
