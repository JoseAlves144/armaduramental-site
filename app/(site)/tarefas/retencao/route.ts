import { timingSafeEqual } from "node:crypto";
import { connection } from "next/server";
import { applyContactRetention } from "@/features/contact";
import { applyRetention } from "@/features/newsletter";
import { contactDeps } from "../../_contact/deps";
import { newsletterDeps } from "../../_newsletter/deps";

/**
 * Retenção de dados (LGPD, doc 05 §4): inscritos (30 dias) e mensagens de contato (12 meses), chamada uma vez por dia pelo Cron da Vercel (vercel.json). A Vercel
 * envia "Authorization: Bearer <CRON_SECRET>"; sem a variável configurada, a rota não existe (404).
 */
function authorized(header: string | null, secret: string): boolean {
  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(header ?? "");
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export async function GET(request: Request) {
  // Sempre por requisição: sem isto, o build geraria uma resposta fixa (404, pois lá não há CRON_SECRET).
  await connection();
  const secret = process.env.CRON_SECRET;
  if (!secret || secret.length < 16) return new Response(null, { status: 404 });
  if (!authorized(request.headers.get("authorization"), secret)) return new Response(null, { status: 401 });

  const anonymized = await applyRetention(await newsletterDeps());
  const contactMessagesDeleted = await applyContactRetention(contactDeps());
  return Response.json({ anonymized, contactMessagesDeleted }, { headers: { "Cache-Control": "no-store" } });
}
