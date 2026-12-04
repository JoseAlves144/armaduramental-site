import { describe, expect, it } from "vitest";
import { footerColumns, primaryNav } from "./navigation";

describe("navegação", () => {
  it("menu principal tem no máximo 5 itens, todos internos", () => {
    expect(primaryNav.length).toBeLessThanOrEqual(5);
    expect(primaryNav.every((item) => item.href.startsWith("/"))).toBe(true);
  });

  it("rodapé leva ao Instagram oficial", () => {
    const links = footerColumns({ instagram: "https://www.instagram.com/armaduramental/" }).flatMap((c) => c.items);
    expect(links.find((l) => l.label === "Instagram")).toMatchObject({ external: true });
  });
});
