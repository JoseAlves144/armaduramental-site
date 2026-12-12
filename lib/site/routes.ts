/**
 * Rotas que já existem. Links para páginas de sprints futuras continuam no menu (o wireframe é o site final),
 * mas não são pré-carregados: o pré-carregamento de uma página inexistente gera 404 e banda desperdiçada.
 * Cada sprint acrescenta aqui o que entregar (S2: "/blog", S3: "/comece", "/sobre"…).
 */
export const LIVE_ROUTES: readonly string[] = [
  "/",
  "/design-system",
  "/blog",
  "/tags",
  // S3
  "/comece",
  "/sobre",
  "/newsletter",
  "/politica-de-privacidade",
  "/termos-de-uso",
  "/lgpd",
  // S4
  "/biblioteca",
  // S5
  "/aplicativo",
  "/contato",
  // S6
  "/ferramentas",
];

export function isLiveRoute(href: string): boolean {
  const path = href.split(/[?#]/)[0] || "/";
  return LIVE_ROUTES.some((route) => path === route || (route !== "/" && path.startsWith(`${route}/`)));
}
