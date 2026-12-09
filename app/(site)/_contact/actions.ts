"use server";

import { redirect } from "next/navigation";
import { sendContactMessage } from "@/features/contact";
import { requestOrigin } from "../_newsletter/deps";
import { contactDeps } from "./deps";

/** Formulário de contato: valida, salva, avisa e redireciona para a página de aviso (sem JavaScript próprio). */
export async function contactAction(formData: FormData): Promise<void> {
  const { ip } = await requestOrigin();
  const code = await sendContactMessage(contactDeps(), {
    name: formData.get("nome"),
    email: formData.get("email"),
    subject: formData.get("assunto"),
    message: formData.get("mensagem"),
    honeypot: formData.get("site"),
    ip,
  });
  redirect(`/aviso/${code}`);
}
