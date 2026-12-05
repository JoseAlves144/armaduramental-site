import { describe, expect, it } from "vitest";
import { hashIp, hashToken, randomToken, signToken, verifyToken } from "./tokens";

const SECRET = "segredo-de-teste-com-mais-de-32-caracteres";
const later = (ms: number) => new Date(Date.now() + ms);

describe("tokens assinados", () => {
  it("devolve os dados quando a assinatura confere", () => {
    const token = signToken({ sid: "42" }, SECRET, "sair", later(60_000));
    expect(verifyToken(token, SECRET, "sair")).toEqual({ sid: "42" });
  });

  it("recusa token vencido", () => {
    const token = signToken({ sid: "42" }, SECRET, "sair", later(1_000));
    expect(verifyToken(token, SECRET, "sair", later(2_000))).toBeNull();
  });

  it("recusa token de outra finalidade", () => {
    const token = signToken({ sid: "42" }, SECRET, "sair", later(60_000));
    expect(verifyToken(token, SECRET, "excluir-dados")).toBeNull();
  });

  it("recusa token assinado com outra chave", () => {
    const token = signToken({ sid: "42" }, "outra-chave-qualquer-com-32-caracteres!", "sair", later(60_000));
    expect(verifyToken(token, SECRET, "sair")).toBeNull();
  });

  it("recusa token adulterado", () => {
    const token = signToken({ sid: "42" }, SECRET, "sair", later(60_000));
    const [, signature] = token.split(".");
    const forged = `${Buffer.from(JSON.stringify({ d: { sid: "1" }, e: Date.now() + 60_000 })).toString("base64url")}.${signature}`;
    expect(verifyToken(forged, SECRET, "sair")).toBeNull();
  });

  it.each(["", "abc", "a.b.c", "a.", ".b", "x".repeat(3000)])("recusa formato inválido %#", (token) => {
    expect(verifyToken(token, SECRET, "sair")).toBeNull();
  });
});

describe("tokens aleatórios e hashes", () => {
  it("gera tokens diferentes e longos", () => {
    const a = randomToken();
    expect(a).not.toBe(randomToken());
    expect(a.length).toBeGreaterThanOrEqual(43);
  });

  it("hash do token é estável e não revela o token", () => {
    expect(hashToken("abc")).toBe(hashToken("abc"));
    expect(hashToken("abc")).not.toContain("abc");
  });

  it("hash do IP depende da chave", () => {
    expect(hashIp("1.2.3.4", SECRET)).toBe(hashIp("1.2.3.4", SECRET));
    expect(hashIp("1.2.3.4", SECRET)).not.toBe(hashIp("1.2.3.4", "outra-chave-qualquer-com-32-caracteres!"));
  });
});
