import { describe, expect, it } from "vitest";
import { createLegalInfo } from "./legal";

const IG = "https://www.instagram.com/armaduramental/";

describe("dados legais", () => {
  it("usa o e-mail de contato configurado", () => {
    expect(createLegalInfo({ CONTACT_EMAIL: " contato@armaduramental.com.br " }, IG).contactEmail).toBe(
      "contato@armaduramental.com.br",
    );
  });

  it.each([undefined, "", "nao-e-email"])("sem e-mail válido (%s), o canal é o Instagram", (value) => {
    const info = createLegalInfo({ CONTACT_EMAIL: value }, IG);
    expect(info.contactEmail).toBeUndefined();
    expect(info.fallbackChannel.href).toBe(IG);
  });
});
