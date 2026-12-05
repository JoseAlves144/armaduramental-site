import { legal } from "@/lib/site/legal";

/** Canais de atendimento de privacidade: o e-mail da marca e, como segunda via, o Direct do Instagram. */
export function ContactChannel() {
  return (
    <>
      <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a> (ou pelo{" "}
      <a href={legal.fallbackChannel.href} rel="noopener noreferrer" target="_blank">
        {legal.fallbackChannel.label}
      </a>
      )
    </>
  );
}
