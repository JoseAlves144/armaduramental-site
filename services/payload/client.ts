import config from "@payload-config";
import { getPayload } from "payload";

/** Instância do Payload (API local: consulta o banco direto, sem HTTP). O Payload a reaproveita entre chamadas. */
export function payloadClient() {
  return getPayload({ config });
}
