import { cacheLife, cacheTag } from "next/cache";
import { payloadClient } from "./client";

export interface RedirectRule {
  to: string;
  permanent: boolean;
}

/** Lista de redirecionamentos do painel, cacheada até alguém editar (etiqueta "redirects"). */
export async function findRedirect(path: string): Promise<RedirectRule | null> {
  "use cache";
  cacheTag("redirects");
  cacheLife("max");
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "redirects",
    where: { from: { equals: path.replace(/\/+$/, "") } },
    limit: 1,
    depth: 0,
  });
  const rule = result.docs[0];
  return rule ? { to: rule.to, permanent: rule.permanent ?? true } : null;
}
