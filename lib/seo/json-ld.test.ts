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
    const data = breadcrumbJsonLd("https://armaduramental.com.br", [{ label: "Início", href: "/" }, { label: "Blog" }]);
    expect(data.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Início", item: "https://armaduramental.com.br/" },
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
