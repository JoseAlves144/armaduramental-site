import { describe, expect, it } from "vitest";
import { isLiveRoute } from "./routes";

describe("rotas publicadas", () => {
  it.each([
    ["/", true],
    ["/#conteudo", true],
    ["/design-system", true],
    ["/blog", true],
    ["/sobre", true],
    ["/comece", true],
    ["/biblioteca", true],
    ["/biblioteca/garra", true],
    ["/videos", false],
    ["/aplicativo", true],
    ["/aplicativo/privacidade", true],
    ["/contato", true],
    ["/comunidade", false],
    ["/blog/habitos/66-dias", true],
  ])("%s → %s", (href, live) => expect(isLiveRoute(href)).toBe(live));
});
