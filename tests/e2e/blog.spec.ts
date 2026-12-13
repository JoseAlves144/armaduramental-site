import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Depende do conteúdo inicial publicado (`npm run seed:publicado`): os 3 artigos da pauta de dezembro.
 * O CI roda o seed antes do build.
 */
const ARTICLE = "/blog/habitos/quanto-tempo-leva-para-formar-um-habito";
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

test.describe("Blog", () => {
  test("listagem mostra os artigos publicados e as categorias", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
    await expect(page.locator("main li article, main li a").first()).toBeVisible();
    // 9 artigos por página: os mais antigos ficam nas páginas seguintes.
    const next = page.getByRole("navigation", { name: "Paginação" }).getByRole("link", { name: /Mais antigos/ });
    if (await next.count()) {
      await next.click();
      await expect(page).toHaveURL(/\/blog\/pagina\/2$/);
      await expect(page.getByRole("link", { name: /Quanto tempo leva para formar um hábito/ }).first()).toBeVisible();
    } else {
      await expect(page.getByRole("link", { name: /Quanto tempo leva para formar um hábito/ }).first()).toBeVisible();
    }
    expect(await axeViolations(page)).toEqual([]);
  });

  test("categoria lista só os artigos dela", async ({ page }) => {
    await page.goto("/blog/habitos");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Hábitos");
    await expect(page.getByRole("link", { name: /resoluções de ano novo/i })).toHaveCount(0);
  });

  test("artigo tem sumário, FAQ, fontes e dados estruturados", async ({ page }) => {
    await page.goto(ARTICLE);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Quanto tempo leva para formar um hábito");
    await expect(page.getByText(/min de leitura/).first()).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Perguntas frequentes" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Fontes" })).toBeVisible();
    await expect(page.locator('a[href^="https://doi.org/10.1002/ejsp.674"]').first()).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${ARTICLE}$`));
    const types = await jsonLdTypes(page);
    for (const type of ["BlogPosting", "FAQPage", "BreadcrumbList"]) expect(types).toContain(type);
    expect(await axeViolations(page)).toEqual([]);
  });

  test("link do sumário leva à seção", async ({ page }) => {
    await page.goto(ARTICLE);
    const nav = page.getByRole("navigation", { name: "Neste artigo" });
    // No celular o sumário fica recolhido num <details>; no computador, lista fixa.
    const summary = nav.locator("summary");
    if (await summary.isVisible()) await summary.click();
    const first = nav.locator("a:visible").first();
    const href = await first.getAttribute("href");
    await first.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
  });

  test("artigo em categoria errada e endereço inexistente dão 404", async ({ request }) => {
    // Primeiro acesso a um endereço desconhecido pode vir como 200 + noindex (renderização sob demanda).
    for (const path of ["/blog/psicologia/quanto-tempo-leva-para-formar-um-habito", "/blog/habitos/nao-existe"]) {
      await request.get(path);
      expect((await request.get(path)).status()).toBe(404);
    }
  });

  test("/blog/pagina/1 redireciona para /blog", async ({ page }) => {
    await page.goto("/blog/pagina/1");
    await expect(page).toHaveURL(/\/blog$/);
  });

  test("tag com menos de 3 artigos não entra no Google", async ({ page }) => {
    await page.goto("/tags/ano-novo");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("RSS e sitemap trazem os artigos", async ({ request }) => {
    const rss = await (await request.get("/rss.xml")).text();
    expect(rss).toContain("<rss");
    expect(rss).toContain(ARTICLE);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain(ARTICLE);
    expect(sitemap).not.toContain("/previa/");
  });

  test("prévia de rascunho não abre sem login", async ({ page }) => {
    // Rota sempre dinâmica (lê cookies dentro de <Suspense>): o 404 chega em streaming, com status 200 e noindex.
    await page.goto("/previa/artigos/1");
    await expect(page.getByText("Esta página não existe")).toBeVisible();
    await expect(page.getByText("Prévia do rascunho")).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  });
});

test.describe("Painel", () => {
  test("tela de login carrega em português e sem erros de CSP", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/admin");
    await expect(page.locator('input[type="email"], input[name="email"]').first()).toBeVisible({ timeout: 30_000 });
    expect(errors.filter((e) => /Content Security Policy|Refused to/i.test(e))).toEqual([]);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("API não expõe usuários", async ({ request }) => {
    expect((await request.get("/api/users")).status()).toBe(403);
  });
});
