import { describe, expect, it } from "vitest";
import { isLiveRoute } from "./routes";

describe("rotas publicadas", () => {
  it.each([
    ["/", true],
    ["/#conteudo", true],
    ["/design-system", true],
    ["/blog", false],
    ["/blog/habitos/66-dias", false],
  ])("%s → %s", (href, live) => expect(isLiveRoute(href)).toBe(live));
});
