import { describe, expect, it } from "vitest";
import {
  bookJsonLd,
  breadcrumbJsonLd,
  mobileAppJsonLd,
  organizationJsonLd,
  serializeJsonLd,
  webApplicationJsonLd,
} from "./json-ld";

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

describe("JSON-LD do livro", () => {
  const site = { url: "https://www.armaduramental.com", name: "Armadura Mental" };
  const base = {
    url: "https://www.armaduramental.com/biblioteca/garra",
    title: "Garra",
    author: "Angela Duckworth",
    year: 2016,
    description: "Perseverança.",
  };

  it("sem nota pessoal, não declara avaliação", () => {
    const data = bookJsonLd(site, base) as Record<string, unknown>;
    expect(data["@type"]).toBe("Book");
    expect(data.review).toBeUndefined();
  });

  it("com nota, declara a resenha da marca de 1 a 5", () => {
    const data = bookJsonLd(site, { ...base, rating: 4, reviewBody: "Bom." }) as {
      review: { reviewRating: { ratingValue: number; bestRating: number }; author: { name: string } };
    };
    expect(data.review.reviewRating).toMatchObject({ ratingValue: 4, bestRating: 5 });
    expect(data.review.author.name).toBe("Armadura Mental");
  });
});

describe("aplicativo", () => {
  it("MobileApplication aponta para a Google Play e não inventa preço nem nota", () => {
    const data = mobileAppJsonLd(
      { url: "https://www.armaduramental.com", name: "Armadura Mental" },
      {
        url: "https://www.armaduramental.com/aplicativo",
        installUrl: "https://play.google.com/store/apps/details?id=com.armaduramental.app",
      },
    );
    expect(data).toMatchObject({ "@type": "MobileApplication", operatingSystem: "Android 8.0 ou mais recente" });
    expect(data).not.toHaveProperty("offers");
    expect(data).not.toHaveProperty("aggregateRating");
  });

  it("ferramenta gratuita: WebApplication com preço zero", () => {
    const data = webApplicationJsonLd(
      { url: "https://exemplo.com" },
      { url: "https://exemplo.com/ferramentas/66-dias", name: "Calculadora", description: "d" },
    );
    expect(data["@type"]).toBe("WebApplication");
    expect(data.offers).toEqual({ "@type": "Offer", price: "0", priceCurrency: "BRL" });
    expect(data.publisher).toEqual({ "@id": "https://exemplo.com/#organizacao" });
  });
});
