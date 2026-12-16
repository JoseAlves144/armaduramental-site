import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function axeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  return results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`);
}

/** Um visitante por teste (IP próprio): os limites por hora continuam valendo sem acumular entre execuções. */
test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-real-ip": `10.${Math.floor(Math.random() * 255)}.${Date.now() % 255}.9` });
});

test.describe("/aplicativo (S5)", () => {
  test("mostra recursos, ciência, telas, roadmap, FAQ e a lista do app", async ({ page }) => {
    await page.goto("/aplicativo");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sua disciplina, visível.");
    await expect(page.getByRole("heading", { level: 2, name: "O que o app já faz" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 3, name: "8 atributos" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "A ciência por trás" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Telas do app" }).getByRole("img")).toHaveCount(6);
    // Colunas vazias somem (hoje não há item "Próximo" no roadmap); as duas com itens precisam aparecer.
    for (const column of ["Lançado", "Em construção"]) {
      await expect(page.getByRole("heading", { level: 3, name: new RegExp(`^${column}`) })).toBeVisible();
    }
    await expect(page.getByText("Quanto custa?")).toBeVisible();
    await expect(page.getByRole("button", { name: "Google Play · em breve" })).toBeDisabled();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/aplicativo$/);

    const types = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((n) => JSON.parse(n.textContent ?? "{}")["@type"]));
    expect(types).toContain("FAQPage");
    expect(types).not.toContain("MobileApplication"); // só depois do link da Google Play
  });

  test("entrar na lista do app (com beta) pede a confirmação por e-mail", async ({ page }) => {
    await page.goto("/aplicativo#lista");
    await page.getByLabel("Seu e-mail").fill(`app+${Date.now()}@exemplo.com`);
    await page.getByLabel(/Quero testar o beta/).check();
    await page.getByLabel(/Concordo em receber e-mails da Armadura Mental sobre o aplicativo/).check();
    await page.getByRole("button", { name: "Entrar na lista" }).last().click();
    // O primeiro envio depois de o servidor subir pode passar de 5 s no computador (rota fria).
    await expect(page).toHaveURL(/\/aviso\/enviado$/, { timeout: 15_000 });
    await expect(page.getByText("Pronto. Enviamos um link de confirmação")).toBeVisible();
  });

  for (const path of ["/aplicativo", "/aplicativo/privacidade"]) {
    test(`${path} sem violações WCAG 2.2 AA`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      expect(await axeViolations(page)).toEqual([]);
    });
  }

  test("política do app diz o essencial para a Google Play", async ({ page }) => {
    await page.goto("/aplicativo/privacidade");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de Privacidade do app");
    await expect(page.getByRole("heading", { level: 2, name: "6. Como apagar seus dados" })).toBeVisible();
    await expect(page.getByText("não tem permissão de acesso à internet")).toBeVisible();
  });

  test("Home e /comece levam à lista do app", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Entrar na lista" })).toHaveAttribute("href", "/aplicativo#lista");
    await page.goto("/comece");
    await expect(page.getByRole("link", { name: "Entrar na lista do app" })).toHaveAttribute(
      "href",
      "/aplicativo#lista",
    );
  });
});

test.describe("/contato (S5)", () => {
  async function fill(page: Page, message: string) {
    await page.goto("/contato");
    await page.getByLabel("Seu nome").fill("Teste E2E");
    await page.getByLabel("Seu e-mail").fill(`contato+${Date.now()}@exemplo.com`);
    await page.getByLabel("Assunto").selectOption("app");
    await page.getByLabel("Mensagem").fill(message);
  }

  test("mensagem válida é enviada", async ({ page }) => {
    await fill(page, "Quando o app chega ao iPhone?");
    await page.getByRole("button", { name: "Enviar mensagem" }).click();
    await expect(page).toHaveURL(/\/aviso\/mensagem-enviada$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mensagem enviada.");
  });

  test("o servidor recusa mensagem curta mesmo sem a validação do navegador", async ({ page }) => {
    await fill(page, "oi");
    await page.locator("form").evaluate((form) => form.setAttribute("novalidate", ""));
    await page.getByRole("button", { name: "Enviar mensagem" }).click();
    await expect(page).toHaveURL(/\/aviso\/mensagem-incompleta$/);
  });

  test("sem violações WCAG 2.2 AA", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/contato");
    expect(await axeViolations(page)).toEqual([]);
  });
});
