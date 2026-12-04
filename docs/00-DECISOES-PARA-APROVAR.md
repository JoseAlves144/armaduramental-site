# 00 · Resumo da Fase 0 e decisões para aprovar

> 2026-12-04 · status: AGUARDANDO APROVAÇÃO · nenhuma linha de código foi escrita

## Em uma frase

Um site **estático e rápido** (Next.js na Vercel) com **painel de administração** (Payload CMS) e banco
**PostgreSQL**, organizado em módulos por feature, com a mesma identidade do app e do Instagram. O primeiro
marco público é tirar o link da bio do Linktree/Google Forms e trazer os leads para dentro da marca.

## Decisões (responda com o número e "ok" ou a sua alternativa)

| #      | Decisão                                       | Minha recomendação                                                                                                                                                                                          | Alternativa                                                                                     |
| ------ | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **D1** | Stack                                         | Next.js + TypeScript + Tailwind + GitHub + Vercel (como no briefing)                                                                                                                                        | —                                                                                               |
| **D2** | CMS                                           | **Payload** (roda dentro do site, dados no seu banco, já traz login para o Premium)                                                                                                                         | Keystatic + MDX (mais barato e simples, mas terá de ser trocado quando chegarem membros e loja) |
| **D3** | Artigos em MDX e Prisma (pedidos no briefing) | Artigos no editor visual do Payload com blocos; **sem Prisma** por enquanto (o Payload já faz o papel). Justificativa no doc 01 §2                                                                          | Manter MDX em arquivos (exige editar código para publicar)                                      |
| **D4** | Provedor de e-mail da newsletter              | Escolher no início da S3 entre Brevo, MailerLite e Kit, com os planos vigentes conferidos na hora. A lista fica sempre no seu banco                                                                         | Você já tem preferência?                                                                        |
| **D5** | Domínio                                       | `armaduramental.com.br` (+ `.com` se disponível), registro em seu nome                                                                                                                                      | Outro nome                                                                                      |
| **D6** | Tema                                          | Escuro por padrão (igual ao app/feed) + claro automático para quem usa o sistema no modo claro                                                                                                              | Só escuro                                                                                       |
| **D7** | Autoria dos artigos                           | Nome real do fundador como autor (ajuda o Google a confiar no conteúdo, o chamado E-E-A-T). Não exige foto nem aparecer em vídeo                                                                            | "Equipe Armadura Mental" (mais anônimo, menos autoridade)                                       |
| **D8** | Plano da Vercel                               | Começar no gratuito (Hobby). **Atenção:** os termos da Vercel restringem o Hobby a uso não comercial; quando houver loja, afiliados ou premium, migrar para o Pro (pago). Conferir os termos vigentes na S0 | Outro host (Netlify, Cloudflare): também funciona, com pequenos ajustes                         |
| **D9** | Ordem das sprints                             | S0 → S1 → S2 → **S3 = MVP público** (doc 07)                                                                                                                                                                | Antecipar Biblioteca/Vídeos                                                                     |

## O que vou precisar de você antes da S0

1. Conta no **GitHub** (se ainda não tiver) — o repositório fica em seu nome.
2. Conta na **Vercel** entrando com o GitHub.
3. Conta no **Neon** (Postgres) — só na S2.
4. Verificar e registrar o **domínio** no registro.br (D5).
5. Conta no provedor de e-mail — só na S3 (D4).

Eu não crio contas nem uso senhas suas: você cria e, quando precisar, cola as chaves nas variáveis de
ambiente da Vercel (eu explico o passo a passo).

## Custos previsíveis

Domínio (anuidade do registro.br) · Vercel Pro quando monetizar · demais serviços nos planos gratuitos no
começo (limites conferidos na hora de contratar). Nada é contratado sem o seu OK.

## Riscos que já estão tratados no plano

| Risco                                                           | Tratamento                                                                         |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Site lento por excesso de recursos                              | Orçamento de JS e Lighthouse no CI bloqueiam a entrega                             |
| Blog genérico                                                   | Design system próprio, 1 acento por seção, sem barra lateral de widgets            |
| Páginas vazias no lançamento (categorias, depoimentos, premium) | Só aparecem quando têm conteúdo real; depoimento nunca é inventado                 |
| Lead preso a fornecedor                                         | Lista no seu banco, provedor atrás de uma interface                                |
| LGPD                                                            | Consentimento registrado, double opt-in, página de direitos, analytics sem cookies |
