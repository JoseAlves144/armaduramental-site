import { serializeJsonLd, type JsonLd as JsonLdData } from "@/lib/seo/json-ld";

/**
 * Insere dados estruturados. `type="application/ld+json"` não executa, então não esbarra na CSP.
 * O conteúdo passa por `serializeJsonLd`, que impede fechar a tag com "</script>".
 */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
