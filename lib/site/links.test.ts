import { describe, expect, it } from "vitest";
import { canLink, linkableItems } from "./links";
import { footerColumns, primaryNav } from "./navigation";

describe("links de rotas futuras", () => {
  it("nas prévias, mostra todos os links", () => {
    expect(canLink("/biblioteca", false)).toBe(true);
    expect(canLink("/loja", false)).toBe(true);
  });

  it("no site público, esconde rotas que não existem e mantém as existentes e externas", () => {
    expect(canLink("/videos", true)).toBe(false);
    expect(canLink("/biblioteca/garra", true)).toBe(true);
    expect(canLink("/aplicativo", true)).toBe(true);
    expect(canLink("/comunidade", true)).toBe(false);
    expect(canLink("/blog", true)).toBe(true);
    expect(canLink("/comece", true)).toBe(true);
    expect(canLink("https://www.instagram.com/armaduramental/", true)).toBe(true);
  });

  it("no site público, menu e rodapé só levam a páginas que existem", () => {
    const columns = footerColumns({ instagram: "https://www.instagram.com/armaduramental/" });
    const visible = [...primaryNav, ...columns.flatMap((c) => c.items)].filter((i) => !i.external);
    const kept = linkableItems(visible, true).map((i) => i.href);
    expect(kept).toEqual(expect.arrayContaining(["/blog", "/biblioteca", "/sobre", "/newsletter", "/lgpd"]));
    expect(kept).not.toContain("/videos");
    expect(kept).toEqual(expect.arrayContaining(["/aplicativo", "/contato"]));
    expect(kept).not.toContain("/comunidade");
  });
});
