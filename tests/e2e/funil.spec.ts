import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function axeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  return results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`);
}

/**
 * Cada teste simula um visitante diferente (IP próprio): o limite de 5 inscrições por hora por origem continua
 * valendo, mas não acumula entre execuções. Na Vercel este cabeçalho é definido pela própria plataforma.
 */
test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-real-ip": `10.${Math.floor(Math.random() * 255)}.${Date.now() % 255}.7` });
});

test.describe("/comece (link da bio)", () => {
  test("mostra o Protocolo, o artigo da semana e os fundamentos", async ({ page }) => {
    await page.goto("/comece");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Comece aqui.");
    await expect(page.getByRole("heading", { name: "Protocolo de 30 dias, grátis no seu e-mail." })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Artigo da semana" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Comece por aqui" })).toBeVisible();
    await expect(page.getByLabel("Seu melhor e-mail")).toBeEnabled();
  });

  test("inscrição válida pede a confirmação por e-mail", async ({ page }) => {
    await page.goto("/comece");
    await page.getByLabel("Seu melhor e-mail").fill(`e2e+${Date.now()}@exemplo.com`);
    await page.getByLabel(/Concordo em receber/).check();
    await page.getByRole("button", { name: "Receber o protocolo" }).click();
    await expect(page).toHaveURL(/\/aviso\/enviado$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Confira seu e-mail.");
    await expect(page.getByText("Pronto. Enviamos um link de confirmação")).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("aviso desconhecido mostra a 404 e fica fora do Google", async ({ page }) => {
    // Código fora da lista: a 404 chega em streaming (Cache Components), com noindex — mesmo padrão da /previa.
    await page.goto(`/aviso/codigo-${Date.now()}`);
    await expect(page.getByText("Esta página não existe")).toBeVisible();
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  });

  test("robô (campo-isca preenchido) não grava nada, mas não denuncia o filtro", async ({ page }) => {
    await page.goto("/comece");
    await page.locator('input[name="site"]').fill("http://spam.example", { force: true });
    await page.getByLabel("Seu melhor e-mail").fill(`robo+${Date.now()}@exemplo.com`);
    await page.getByLabel(/Concordo em receber/).check();
    await page.getByRole("button", { name: "Receber o protocolo" }).click();
    await expect(page.getByText("Pronto. Enviamos um link de confirmação")).toBeVisible();
  });

  for (const scheme of ["dark", "light"] as const) {
    test(`sem violações WCAG 2.2 AA no tema ${scheme === "dark" ? "escuro" : "claro"}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await page.goto("/comece");
      expect(await axeViolations(page)).toEqual([]);
    });
  }
});

test.describe("páginas institucionais e legais", () => {
  const pages = [
    ["/sobre", "A motivação acaba. A disciplina permanece."],
    ["/newsletter", "Uma carta por semana. Um sistema por carta."],
    ["/politica-de-privacidade", "Política de Privacidade"],
    ["/termos-de-uso", "Termos de uso"],
    ["/lgpd", "Seus dados, suas regras."],
  ] as const;

  for (const [path, title] of pages) {
    test(`${path} abre, é acessível e tem canonical`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
      expect(await axeViolations(page)).toEqual([]);
    });
  }

  test("rodapé leva às páginas legais sem 404", async ({ page }) => {
    await page.goto("/");
    for (const name of ["Privacidade", "Termos de uso", "LGPD", "Sobre", "Newsletter"]) {
      const href = await page.getByRole("contentinfo").getByRole("link", { name, exact: true }).getAttribute("href");
      const response = await page.request.get(href ?? "/");
      expect(response.status(), `${name} → ${href}`).toBe(200);
    }
  });

  test("pedido de exclusão não revela se o e-mail existe", async ({ page }) => {
    await page.goto("/lgpd");
    await page.getByLabel("E-mail inscrito").fill(`ninguem+${Date.now()}@exemplo.com`);
    await page.getByRole("button", { name: "Pedir exclusão" }).click();
    await expect(page.getByText("Pedido recebido. Se este e-mail estiver na nossa base")).toBeVisible();
  });
});

test.describe("links de e-mail", () => {
  test("sem token, avisa que o link está incompleto", async ({ page }) => {
    await page.goto("/newsletter/confirmar");
    await expect(page.getByText("Este link está incompleto.")).toBeVisible();
  });

  test("abrir o link não confirma nada: só o clique, e token inválido é recusado", async ({ page }) => {
    await page.goto("/newsletter/confirmar?token=token-invalido-com-mais-de-vinte-caracteres");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Falta um clique.");
    await page.getByRole("button", { name: "Confirmar inscrição" }).click();
    await expect(page.getByText("Este link já foi usado ou não é válido.")).toBeVisible();
  });

  test("links de e-mail ficam fora do Google", async ({ page }) => {
    for (const path of ["/newsletter/confirmar", "/newsletter/sair", "/lgpd/excluir"]) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    }
  });

  test("download sem link válido volta para a /comece, sem entregar o PDF", async ({ request }) => {
    const response = await request.get("/materiais/protocolo-30-dias/baixar?token=falso", { maxRedirects: 0 });
    expect(response.status()).toBe(303);
    expect(response.headers()["location"]).toMatch(/\/comece$/);
  });

  test("tarefa de retenção não existe sem a chave da Vercel", async ({ request }) => {
    expect((await request.get("/tarefas/retencao")).status()).toBe(404);
  });
});
