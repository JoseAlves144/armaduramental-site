import { legal } from "@/lib/site/legal";

/** Canal de atendimento de privacidade: e-mail configurado ou, sem ele, o Direct do Instagram. */
export function ContactChannel() {
  if (legal.contactEmail) return <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>;
  return (
    <a href={legal.fallbackChannel.href} rel="noopener noreferrer" target="_blank">
      {legal.fallbackChannel.label}
    </a>
  );
}
