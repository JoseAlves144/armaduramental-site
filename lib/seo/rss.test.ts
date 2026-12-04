import { describe, expect, it } from "vitest";
import { buildRss } from "./rss";

describe("RSS", () => {
  it("escapa caracteres especiais e usa datas RFC 822", () => {
    const xml = buildRss({
      title: "Blog",
      siteUrl: "https://x.test",
      description: "d",
      items: [
        {
          title: "Quando <x> & y",
          url: "https://x.test/a",
          description: "“aspas”",
          publishedAt: "2026-12-07",
          category: "Hábitos",
        },
      ],
    });
    expect(xml).toContain("<title>Quando &lt;x&gt; &amp; y</title>");
    expect(xml).toContain("<pubDate>Mon, 07 Dec 2026 12:00:00 GMT</pubDate>");
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
  });
});
