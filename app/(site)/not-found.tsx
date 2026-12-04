import { NotFoundContent } from "@/components/layout/NotFoundContent";

/** 404 dentro do site (ex.: artigo com slug inexistente chama notFound()). Herda cabeçalho e rodapé. */
export default function NotFound() {
  return <NotFoundContent action={{ label: "Ver os artigos", href: "/blog" }} />;
}
