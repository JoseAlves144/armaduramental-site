import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, isExternalHref } from "./Button";
import { clampProgress } from "./ProgressBar";

describe("Button", () => {
  it("reconhece links externos", () => {
    expect(isExternalHref("https://www.instagram.com/armaduramental/")).toBe(true);
    expect(isExternalHref("/blog")).toBe(false);
    expect(isExternalHref("#conteudo")).toBe(false);
  });

  it("sem href vira <button type=button>", () => {
    render(<Button>Enviar</Button>);
    expect(screen.getByRole("button", { name: "Enviar" })).toHaveProperty("type", "button");
  });

  it("link externo ganha rel=noopener", () => {
    render(<Button href="https://example.com">Fora</Button>);
    expect(screen.getByRole("link", { name: "Fora" }).getAttribute("rel")).toContain("noopener");
  });
});

describe("ProgressBar", () => {
  it.each([
    [-1, 0],
    [0.37, 0.37],
    [2, 1],
    [Number.NaN, 0],
  ])("limita %d a %d", (input, expected) => expect(clampProgress(input)).toBe(expected));
});
