import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function axeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  return results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`);
}

test.describe("Home", () => {
  test("mostra o posicionamento e as seções do wireframe", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("A motivação acaba. A disciplina permanece.");
    await expect(page).toHaveTitle(/Armadura Mental/);
    for (const name of ["Últimos artigos", "Categorias", "Biblioteca", "Vídeos", "Sua disciplina, visível."]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    // Depoimentos só aparecem quando existir um depoimento real.
    await expect(page.getByText(/depoimento/i)).toHaveCount(0);
  });

  test("formulário da newsletter está aberto (fora da Vercel, os e-mails vão para o terminal)", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByLabel("Seu melhor e-mail")).toBeEnabled();
    await expect(page.getByText("As inscrições abrem em breve.")).toHaveCount(0);
  });

  test("link de pular conteúdo leva ao <main>", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page).toHaveURL(/#conteudo$/);
  });

  for (const scheme of ["dark", "light"] as const) {
    test(`sem violações WCAG 2.2 AA no tema ${scheme === "dark" ? "escuro" : "claro"}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await page.goto("/");
      expect(await axeViolations(page)).toEqual([]);
    });
  }

  test("não cria rolagem horizontal", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("tem dados estruturados de Organização e Site", async ({ page }) => {
    await page.goto("/");
    const json = await page.locator('script[type="application/ld+json"]').first().textContent();
    const data = JSON.parse(json ?? "[]") as { "@type": string }[];
    expect(data.map((d) => d["@type"])).toEqual(["Organization", "WebSite"]);
  });

  test("fica fora do Google antes do lançamento", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toMatch(/Disallow: \/\s*$/m);
  });
});

test.describe("menu do celular", () => {
  test.skip(({ isMobile }) => !isMobile, "o menu em popover só existe no celular");

  test("abre, navega por teclado e fecha", async ({ page }) => {
    await page.goto("/");
    const menu = page.locator("#menu-celular");
    await expect(menu).toBeHidden();
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: "Blog" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });
});

test.describe("páginas de apoio", () => {
  test("404 da marca responde com status 404 e é acessível", async ({ page }) => {
    const response = await page.goto("/pagina-que-nao-existe");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Esta página não existe.");
    expect(await axeViolations(page)).toEqual([]);
  });

  test("design system é acessível e fora do Google", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/design-system");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Design system");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    expect(await axeViolations(page)).toEqual([]);
  });

  test("imagem de compartilhamento, ícone e manifest existem", async ({ request }) => {
    const og = await request.get("/opengraph-image");
    expect(og.status()).toBe(200);
    expect(og.headers()["content-type"]).toBe("image/png");
    expect((await request.get("/apple-icon")).status()).toBe(200);
    const manifest = await (await request.get("/manifest.webmanifest")).json();
    expect(manifest.lang).toBe("pt-BR");
  });
});

test.describe("cabeçalhos HTTP", () => {
  test("enviam as proteções de segurança", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).not.toContain("unsafe-eval");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["strict-transport-security"]).toContain("max-age=");
    expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("a página carrega sem erros no console", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
});
