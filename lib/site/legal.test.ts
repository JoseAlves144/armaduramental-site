import { describe, expect, it } from "vitest";
import { createLegalInfo, DEFAULT_CONTACT_EMAIL } from "./legal";

const IG = "https://www.instagram.com/armaduramental/";

describe("dados legais", () => {
  it("usa o e-mail de contato configurado na Vercel", () => {
    expect(createLegalInfo({ CONTACT_EMAIL: " contato@exemplo.com " }, IG).contactEmail).toBe("contato@exemplo.com");
  });

  it.each([undefined, "", "nao-e-email"])("sem e-mail válido (%s), usa o contato público da marca", (value) => {
    const info = createLegalInfo({ CONTACT_EMAIL: value }, IG);
    expect(info.contactEmail).toBe(DEFAULT_CONTACT_EMAIL);
    expect(DEFAULT_CONTACT_EMAIL).toBe("armaduramental@gmail.com");
    expect(info.fallbackChannel.href).toBe(IG);
  });
});
