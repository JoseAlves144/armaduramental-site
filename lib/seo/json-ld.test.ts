import { describe, expect, it } from "vitest";
import { breadcrumbJsonLd, organizationJsonLd, serializeJsonLd } from "./json-ld";

describe("JSON-LD", () => {
  it("escapa < e separadores de linha para não fechar a tag <script>", () => {
    const out = serializeJsonLd({ name: `</script><b>${String.fromCharCode(0x2028)}` });
    expect(out).not.toContain("<");
    expect(out).not.toContain(String.fromCharCode(0x2028));
    expect(JSON.parse(out).name).toBe(`</script><b>${String.fromCharCode(0x2028)}`);
  });

  it("breadcrumb usa URLs absolutas e deixa o último item sem link", () => {
    const data = breadcrumbJsonLd("https://www.armaduramental.com", [
      { label: "Início", href: "/" },
      { label: "Blog" },
    ]);
    expect(data.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.armaduramental.com/" },
      { "@type": "ListItem", position: 2, name: "Blog" },
    ]);
  });

  it("organização lista só redes sociais existentes", () => {
    const data = organizationJsonLd({
      name: "Armadura Mental",
      url: "https://x.test",
      description: "d",
      social: { instagram: "https://www.instagram.com/armaduramental/" },
    });
    expect(data.sameAs).toEqual(["https://www.instagram.com/armaduramental/"]);
  });
});

describe("JSON-LD do artigo", () => {
  it("BlogPosting liga o autor e a organização editora", async () => {
    const { articleJsonLd } = await import("./json-ld");
    const data = articleJsonLd(
      { url: "https://x.test" },
      {
        url: "https://x.test/blog/habitos/a",
        title: "T",
        description: "D",
        imageUrl: "https://x.test/img.png",
        publishedAt: "2026-12-07",
        modifiedAt: "2026-12-08T10:00:00.000Z",
        authorName: "Autor",
        section: "Hábitos",
        keywords: [],
      },
    );
    expect(data).toMatchObject({
      "@type": "BlogPosting",
      author: { "@type": "Person", name: "Autor" },
      publisher: { "@id": "https://x.test/#organizacao" },
    });
    expect(data).not.toHaveProperty("keywords");
  });

  it("FAQPage só existe com perguntas", async () => {
    const { faqJsonLd } = await import("./json-ld");
    expect(faqJsonLd([])).toBeNull();
    expect(faqJsonLd([{ question: "P?", answer: "R" }])?.mainEntity).toHaveLength(1);
  });
});
