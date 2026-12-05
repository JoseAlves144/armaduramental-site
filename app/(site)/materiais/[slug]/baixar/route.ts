import { readFile } from "node:fs/promises";
import path from "node:path";
import { authorizeDownload } from "@/features/newsletter";
import { newsletterDeps } from "../../../_newsletter/deps";

/**
 * Download do material (S-26). Só com link assinado e válido, de inscrito confirmado. O PDF fica fora de
 * `public/` (incluído no deploy por `outputFileTracingIncludes` no next.config.ts).
 * Link inválido ou vencido leva à /comece, onde dá para pedir de novo (quem já é inscrito recebe o material outra vez).
 */
export async function GET(request: Request, { params }: RouteContext<"/materiais/[slug]/baixar">) {
  const { slug } = await params;
  const token = new URL(request.url).searchParams.get("token");
  const magnet = await authorizeDownload(await newsletterDeps(), slug, token);
  if (!magnet) {
    return Response.redirect(new URL("/comece", request.url), 303);
  }

  // Pasta fixa no caminho: o deploy inclui só content/materiais (e não o projeto inteiro).
  const file = await readFile(path.join(process.cwd(), "content", "materiais", path.basename(magnet.file)));
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${magnet.downloadName}"`,
      "Content-Length": String(file.byteLength),
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
