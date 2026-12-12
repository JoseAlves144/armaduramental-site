import { habitCalendarFile, parseHabitInput, planQuery } from "@/features/tools";
import { site } from "@/lib/site/config";

/**
 * Arquivo de agenda da calculadora 66 dias. Gerado na hora a partir do endereço: nada é salvo, e a resposta não
 * fica em cache (o nome do hábito é de quem pediu).
 */
export async function GET(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const now = new Date();
  const input = parseHabitInput({ habit: params.get("habito"), start: params.get("inicio") }, now);
  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
  if (!input) return new Response("Data inválida.", { status: 400, headers });

  const url = `${new URL("/ferramentas/66-dias", site.url)}?${planQuery(input)}`;
  const body = habitCalendarFile(input, { url, now, domain: new URL(site.url).hostname });
  return new Response(body, {
    headers: {
      ...headers,
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="plano-66-dias.ics"',
    },
  });
}
