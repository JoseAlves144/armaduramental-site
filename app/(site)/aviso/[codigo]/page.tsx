import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { CONTACT_NOTICE_CODES, findContactNotice } from "@/features/contact";
import { findNotice, NOTICE_CODES } from "@/features/newsletter";
import { requireFullSite } from "@/lib/site/guards";
import { TextPage } from "../../_components/TextPage";

/**
 * Páginas de aviso pós-formulário (estáticas, fora do Google). /aviso/enviado = conversão da newsletter.
 * Cada aviso tem título próprio. Código fora da lista mostra a 404 (com noindex); com Cache Components ela
 * chega em streaming, às vezes com status 200 — mesmo padrão da /previa, sem risco: nada linka para lá.
 */
/** Avisos da newsletter (inscrição, LGPD) e do contato. */
function anyNotice(code: string) {
  return findNotice(code) ?? findContactNotice(code);
}

export async function generateMetadata({ params }: PageProps<"/aviso/[codigo]">): Promise<Metadata> {
  const notice = anyNotice((await params).codigo);
  if (!notice) notFound();
  return { title: notice.title, robots: { index: false, follow: false } };
}

export function generateStaticParams() {
  return [...NOTICE_CODES, ...CONTACT_NOTICE_CODES].map((codigo) => ({ codigo }));
}

export default async function NoticePage({ params }: PageProps<"/aviso/[codigo]">) {
  requireFullSite();
  const notice = anyNotice((await params).codigo);
  if (!notice) notFound();
  return (
    <TextPage
      title={notice.title}
      after={
        <div className="grid justify-items-start gap-6">
          <Alert tone={notice.tone}>{notice.message}</Alert>
          <Button href={notice.next.href} variant="secondary" size="lg">
            {notice.next.label}
          </Button>
        </div>
      }
    />
  );
}
