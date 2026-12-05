/**
 * Medição de audiência sem cookies (S-29): Vercel Web Analytics, só contagem agregada de visitas.
 *
 * Sem o pacote npm: o componente dele colocava ~7 KB de JavaScript em todas as páginas só para injetar este
 * mesmo script. Aqui o HTML já chega com ele (servido pelo próprio domínio, então a CSP não muda).
 *
 * `beforeSend` remove a query string: links de e-mail levam tokens (confirmar, sair, excluir) que não podem ir
 * para a medição. Só é renderizado na Vercel (ver SiteDocument).
 */
const QUEUE_AND_PRIVACY = [
  "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};",
  'window.va("beforeSend",function(e){var u=new URL(e.url);u.search="";e.url=u.toString();return e});',
].join("");

export function AudienceAnalytics() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: QUEUE_AND_PRIVACY }} />
      <script defer src="/_vercel/insights/script.js" />
    </>
  );
}
