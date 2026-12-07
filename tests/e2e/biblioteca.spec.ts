import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Biblioteca (S4). Depende dos livros publicados por `npm run seed:publicado` (o CI roda antes do build).
 * Na produção os livros entram como rascunho; aqui o site de teste mostra a estante completa.
 */
const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function axeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  return results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`);
}

async function jsonLdTypes(page: Page): Promise<string[]> {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  return blocks.flatMap((text) => {
    const data = JSON.parse(text) as unknown;
    return (Array.isArray(data) ? data : [data]).map((item) => (item as { "@type": string })["@type"]);
  });
}

test.describe("Biblioteca", () => {
  test("lista os livros agrupados por atributo, com atalhos por tema", async ({ page }) => {
    await page.goto("/biblioteca");
    await expect(page.getByRole("heading", { level: 1, name: "Biblioteca" })).toBeVisible();
    for (const name of ["Disciplina", "Foco", "Espírito", "Resistência"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    const themes = page.getByRole("navigation", { name: "Temas da biblioteca" });
    await themes.getByRole("link", { name: /Foco/ }).click();
    await expect(page).toHaveURL(/#foco$/);
    await expect(page.getByRole("link", { name: /Trabalho Focado/ })).toBeVisible();
    expect(await axeViolations(page)).toEqual([]);
  });

  test("página do livro tem resumo, ensinamentos, críticas e dados estruturados", async ({ page }) => {
    await page.goto("/biblioteca/habitos-atomicos");
    await expect(page.getByRole("heading", { level: 1, name: "Hábitos Atômicos" })).toBeVisible();
    for (const name of ["Resumo", "Principais ensinamentos", "Cuidados e críticas"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    await expect(page.getByText("Edição brasileira: Alta Books")).toBeVisible();
    // Sem nota pessoal no seed: a página não mostra estrelas nem declara avaliação ao Google.
    await expect(page.getByRole("img", { name: /^Nota \d de 5$/ })).toHaveCount(0);
    const types = await jsonLdTypes(page);
    expect(types).toContain("Book");
    expect(types).toContain("BreadcrumbList");
    expect(await axeViolations(page)).toEqual([]);
  });

  test("a estante da Home leva à página do livro", async ({ page }) => {
    await page.goto("/");
    // Lê o endereço em vez de clicar: no celular a rolagem suave até a estante faz o clique cair em outra seção.
    const href = await page
      .getByRole("list", { name: "Livros recomendados" })
      .getByRole("link")
      .first()
      .getAttribute("href");
    expect(href).toMatch(/^\/biblioteca\/[a-z0-9-]+$/);
    await page.goto(href!);
    await expect(page.getByRole("heading", { level: 2, name: "Resumo" })).toBeVisible();
  });

  test("livro inexistente mostra a página de erro da marca, fora do Google", async ({ page }) => {
    await page.goto("/biblioteca/livro-que-nao-existe");
    await expect(page.getByText(/Esta página não existe/)).toBeVisible();
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  });

  test("prévia de rascunho de livro é 404 para quem não está logado no painel", async ({ page }) => {
    const response = await page.goto("/previa/livros/1");
    await expect(page.getByText(/Esta página não existe/)).toBeVisible();
    expect(response?.status()).not.toBe(500);
  });
});
