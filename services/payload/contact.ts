import type { ContactRepository } from "@/features/contact/domain/ports";
import { payloadClient } from "./client";

/**
 * Mensagens de contato no Payload. Sempre com `overrideAccess`: o painel não deixa ninguém criar mensagens
 * (só o site, por este adaptador, depois das validações do caso de uso).
 */
export const payloadContactRepository: ContactRepository = {
  async save({ name, email, subject, message, ipHash }) {
    const payload = await payloadClient();
    await payload.create({
      collection: "contact-messages",
      data: { name, email, subject, message, ipHash, handled: false },
      depth: 0,
      overrideAccess: true,
    });
  },
  async countSince(ipHash, since) {
    const payload = await payloadClient();
    const { totalDocs } = await payload.count({
      collection: "contact-messages",
      where: { and: [{ ipHash: { equals: ipHash } }, { createdAt: { greater_than_equal: since.toISOString() } }] },
      overrideAccess: true,
    });
    return totalDocs;
  },
  async deleteOlderThan(before) {
    const payload = await payloadClient();
    const { docs } = await payload.delete({
      collection: "contact-messages",
      where: { createdAt: { less_than: before.toISOString() } },
      depth: 0,
      overrideAccess: true,
    });
    return docs.length;
  },
};
