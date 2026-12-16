import type { Subscriber, SubscriberPatch, SubscriberRepository } from "@/features/newsletter";
import type { Subscriber as SubscriberDoc } from "@/types/payload-types";
import { payloadClient } from "./client";

/**
 * Inscritos no Payload. Sempre com `overrideAccess`: o painel não deixa ninguém criar ou alterar inscritos
 * (só o site, por estas funções, depois das validações dos casos de uso).
 */

const date = (value: string | null | undefined) => (value ? new Date(value) : null);
const iso = (value: Date | null | undefined) => (value === undefined ? undefined : (value?.toISOString() ?? null));

function toSubscriber(doc: SubscriberDoc): Subscriber {
  return {
    id: String(doc.id),
    email: doc.email,
    status: doc.status,
    source: doc.source,
    lists: doc.lists ?? [],
    pendingLists: doc.pendingLists ?? [],
    betaTester: doc.betaTester ?? false,
    confirmTokenHash: doc.confirmTokenHash ?? null,
    confirmTokenExpiresAt: date(doc.confirmTokenExpiresAt),
    confirmedAt: date(doc.confirmedAt),
    unsubscribedAt: date(doc.unsubscribedAt),
    lastEmailAt: date(doc.lastEmailAt),
    createdAt: new Date(doc.createdAt),
  };
}

function toData(patch: SubscriberPatch) {
  const data = {
    email: patch.email,
    status: patch.status,
    source: patch.source,
    lists: patch.lists,
    pendingLists: patch.pendingLists,
    betaTester: patch.betaTester,
    confirmTokenHash: patch.confirmTokenHash,
    confirmTokenExpiresAt: iso(patch.confirmTokenExpiresAt),
    confirmedAt: iso(patch.confirmedAt),
    unsubscribedAt: iso(patch.unsubscribedAt),
    lastEmailAt: iso(patch.lastEmailAt),
  };
  return Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined));
}

async function findOne(where: Parameters<Awaited<ReturnType<typeof payloadClient>>["find"]>[0]["where"]) {
  const payload = await payloadClient();
  const { docs } = await payload.find({ collection: "subscribers", where, limit: 1, depth: 0, overrideAccess: true });
  return docs[0] ? toSubscriber(docs[0]) : null;
}

export const payloadSubscriberRepository: SubscriberRepository = {
  findByEmail: (email) => findOne({ email: { equals: email } }),
  findByConfirmTokenHash: (hash) => findOne({ confirmTokenHash: { equals: hash } }),
  async findById(id) {
    if (!/^\d+$/.test(id)) return null;
    return findOne({ id: { equals: Number(id) } });
  },
  async create(data) {
    const payload = await payloadClient();
    const doc = await payload.create({
      collection: "subscribers",
      data: { ...toData(data), email: data.email, status: data.status, source: data.source },
      depth: 0,
      overrideAccess: true,
    });
    return toSubscriber(doc);
  },
  async update(id, patch) {
    const payload = await payloadClient();
    const doc = await payload.update({
      collection: "subscribers",
      id: Number(id),
      data: toData(patch),
      depth: 0,
      overrideAccess: true,
    });
    return toSubscriber(doc);
  },
  async addConsent({ subscriberId, consent, ipHash, userAgent }) {
    const payload = await payloadClient();
    await payload.create({
      collection: "consent-records",
      data: {
        subscriber: Number(subscriberId),
        purpose: consent.purpose,
        consentVersion: consent.version,
        consentText: consent.text,
        ipHash,
        userAgent,
      },
      depth: 0,
      overrideAccess: true,
    });
  },
  async countConsentsSince(ipHash, since) {
    const payload = await payloadClient();
    const { totalDocs } = await payload.count({
      collection: "consent-records",
      where: {
        and: [
          ...(ipHash ? [{ ipHash: { equals: ipHash } }] : []),
          { createdAt: { greater_than_equal: since.toISOString() } },
        ],
      },
      overrideAccess: true,
    });
    return totalDocs;
  },
  async listExpired(before) {
    const payload = await payloadClient();
    const cutoff = before.toISOString();
    const { docs } = await payload.find({
      collection: "subscribers",
      where: {
        or: [
          { and: [{ status: { equals: "descadastrado" } }, { unsubscribedAt: { less_than: cutoff } }] },
          { and: [{ status: { equals: "pendente" } }, { createdAt: { less_than: cutoff } }] },
        ],
      },
      limit: 500,
      depth: 0,
      overrideAccess: true,
    });
    return docs.map(toSubscriber);
  },
};
