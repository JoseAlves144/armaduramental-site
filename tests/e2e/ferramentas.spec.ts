import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function axeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  return results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`);
}

test.describe("calculadora 66 dias (S6)", () => {
  test("calcula o dia 66, os marcos e o calendário a partir do formulário", async ({ page }) => {
    await page.goto("/ferramentas/66-dias");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Calculadora de 66 dias");
    await page.getByLabel("Qual hábito?").fill("ler 10 páginas");
    await page.getByLabel("Dia 1").fill("2027-01-01");
    await page.getByRole("button", { name: "Calcular meu dia 66" }).click();

    await expect(page).toHaveURL(/habito=ler\+10\+p%C3%A1ginas&inicio=2027-01-01/);
    await expect(
      page.getByRole("heading", { level: 2, name: /Dia 66 de “ler 10 páginas”: 7 de março de 2027/ }),
    ).toBeVisible();
    await expect(page.getByText("de 18 de janeiro de 2027 a 11 de setembro de 2027")).toBeVisible();
    await expect(page.locator("#calendario li")).toHaveCount(66);
    await expect(page.getByLabel("Qual hábito?")).toHaveValue("ler 10 páginas");
  });

  test("baixa o arquivo de agenda com os 4 marcos", async ({ page, request }) => {
    await page.goto("/ferramentas/66-dias?habito=correr&inicio=2027-01-01");
    const href = await page.getByRole("link", { name: "Adicionar à agenda" }).getAttribute("href");
    expect(href).toBe("/ferramentas/66-dias/agenda.ics?habito=correr&inicio=2027-01-01");
    const response = await request.get(href!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/calendar");
    expect(response.headers()["cache-control"]).toBe("no-store");
    const body = await response.text();
    expect(body.match(/BEGIN:VEVENT/g)).toHaveLength(4);
    expect(body).toContain("DTSTART;VALUE=DATE:20270307");
    expect((await request.get("/ferramentas/66-dias/agenda.ics?inicio=ontem")).status()).toBe(400);
  });

  test("data fora da janela mostra o erro no campo", async ({ page }) => {
    await page.goto("/ferramentas/66-dias?inicio=2001-01-01");
    await expect(page.getByText("Use um dia real entre o ano passado")).toBeVisible();
    await expect(page.locator("#calendario")).toHaveCount(0);
  });

  test("dados para o Google: ferramenta gratuita e FAQ", async ({ page }) => {
    await page.goto("/ferramentas/66-dias");
    const types = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.flatMap((n) => [JSON.parse(n.textContent ?? "{}")].flat().map((d) => d["@type"])));
    expect(types).toEqual(expect.arrayContaining(["WebApplication", "FAQPage", "BreadcrumbList"]));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/ferramentas\/66-dias$/);
  });

  test("é encontrada pelo índice, pelo artigo, pela Home e pelo /comece", async ({ page }) => {
    await page.goto("/ferramentas");
    await expect(page.getByRole("link", { name: /Calculadora de 66 dias/ })).toHaveAttribute(
      "href",
      "/ferramentas/66-dias",
    );
    await page.goto("/blog/habitos/quanto-tempo-leva-para-formar-um-habito");
    await expect(page.getByRole("link", { name: "Calcular o meu dia 66 →" })).toBeVisible();
    for (const path of ["/", "/comece"]) {
      await page.goto(path);
      await expect(page.getByRole("link", { name: "Calcular meu dia 66" })).toHaveAttribute(
        "href",
        "/ferramentas/66-dias",
      );
    }
  });

  for (const path of ["/ferramentas", "/ferramentas/66-dias?habito=ler&inicio=2027-01-01"]) {
    test(`${path.split("?")[0]} sem violações WCAG 2.2 AA`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      expect(await axeViolations(page)).toEqual([]);
    });
  }

  test("na impressão, só o plano aparece", async ({ page }) => {
    await page.goto("/ferramentas/66-dias?habito=ler&inicio=2027-01-01");
    await page.emulateMedia({ media: "print" });
    await expect(page.locator("header").first()).toBeHidden();
    await expect(page.locator("footer").first()).toBeHidden();
    await expect(page.getByRole("button", { name: "Calcular meu dia 66" })).toBeHidden();
    await expect(page.locator("#calendario li").first()).toBeVisible();
  });
});

test.describe("mural do plano (dez/2026)", () => {
  test("baixa o PDF direto, sem cadastro", async ({ page, request }) => {
    await page.goto("/ferramentas/mural-do-plano");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mural do Plano 2027");
    const link = page.getByRole("link", { name: "Baixar o PDF (A4, 2 páginas)" });
    await expect(link).toHaveAttribute("download", "");
    const response = await request.get((await link.getAttribute("href"))!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/ferramentas\/mural-do-plano$/);
  });

  test("o atalho /mural leva à página e o índice lista o mural", async ({ page }) => {
    await page.goto("/mural");
    await expect(page).toHaveURL(/\/ferramentas\/mural-do-plano$/);
    await page.goto("/ferramentas");
    await expect(page.getByRole("link", { name: /Mural do Plano 2027/ })).toHaveAttribute(
      "href",
      "/ferramentas/mural-do-plano",
    );
  });

  test("sem violações WCAG 2.2 AA", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/ferramentas/mural-do-plano");
    expect(await axeViolations(page)).toEqual([]);
  });
});

test.describe("arquivo da carta (S6)", () => {
  test("lista as cartas e abre uma edição", async ({ page }) => {
    await page.goto("/newsletter");
    await expect(page.getByRole("heading", { level: 2, name: "Últimas cartas" })).toBeVisible();
    await page.getByRole("link", { name: "Ver todas as cartas" }).click();
    await expect(page).toHaveURL(/\/newsletter\/edicoes$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cartas anteriores.");
    await page.getByRole("link", { name: /Carta de exemplo/ }).click();
    await expect(page).toHaveURL(/\/newsletter\/edicoes\/carta-de-exemplo$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carta de exemplo: o dia que não conta");
    await expect(page.getByRole("article").getByText(/Carta nº 1 · enviada em 6 de dezembro de 2026/)).toBeVisible();
    await expect(page.locator(".article-prose strong")).toHaveText("não desfaz");
    await expect(page.getByRole("heading", { name: "Receba as próximas no seu e-mail" })).toBeVisible();
  });

  test("edição desconhecida responde 404", async ({ page }) => {
    await page.goto(`/newsletter/edicoes/nao-existe-${Date.now()}`);
    await expect(page.getByText("Esta página não existe")).toBeVisible();
  });

  test("sem violações WCAG 2.2 AA", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of ["/newsletter/edicoes", "/newsletter/edicoes/carta-de-exemplo"]) {
      await page.goto(path);
      expect(await axeViolations(page), path).toEqual([]);
    }
  });
});
