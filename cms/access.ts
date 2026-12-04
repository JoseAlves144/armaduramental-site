import type { Access } from "payload";

/** Só quem está logado no painel (a equipe). O site público não tem login até a S7. */
export const isTeam: Access = ({ req }) => Boolean(req.user);

/** Público vê só o que está publicado; a equipe vê rascunhos também. */
export const publishedOrTeam: Access = ({ req }) => (req.user ? true : { _status: { equals: "published" } });

export const anyone: Access = () => true;
