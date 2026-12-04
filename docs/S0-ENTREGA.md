# S0 · Fundação: entrega

> 2026-12-04 · status: CONCLUÍDA NO COMPUTADOR, aguardando GitHub e Vercel (contas do fundador)

## 1. O que foi feito

| ID   | Item                                                                                   | Status                              | Onde                                                                 |
| ---- | -------------------------------------------------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------- |
| S-01 | Projeto Next.js 16.5 + React 19.3 + TypeScript strict + Tailwind 4 + ESLint + Prettier | ✅ local · ⏳ GitHub                | raiz do projeto; repositório git local criado                        |
| S-02 | Estrutura de pastas do doc 01 + regras de arquitetura no lint                          | ✅                                  | `eslint.config.mjs` (`eslint-plugin-boundaries`)                     |
| S-03 | `tokens.json` → `tokens.css` com a paleta do app                                       | ✅                                  | `styles/tokens.json`, `scripts/build-tokens.ts`                      |
| S-04 | Vitest, Playwright + axe, Lighthouse CI no GitHub Actions                              | ✅ local · ⏳ 1ª execução no GitHub | `.github/workflows/ci.yml`                                           |
| S-05 | Vercel + domínio + previews por PR                                                     | ⏳ depende de você                  | guia na seção 4                                                      |
| S-06 | Cabeçalhos de segurança + noindex até o lançamento                                     | ✅                                  | `lib/security/headers.ts`, `lib/seo/robots.ts`, `lib/site/config.ts` |

Página publicada: "em construção", com a mesma identidade da prévia aprovada (Sora/Inter self-hosted, brasão
do perfil, uma palavra dourada, barra de progresso) e link para o Instagram.

## 2. Verificações (rodadas nesta máquina em 2026-12-04)

| Verificação                                | Resultado                                                                                                                |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Testes unitários (Vitest)                  | **25/25** passando: tokens = Color.kt, contraste AA, CSP, cabeçalhos, robots, URL/indexação                              |
| Testes e2e (Playwright, desktop + celular) | **12/12** passando: axe WCAG 2.2 AA sem violações, sem rolagem horizontal, cabeçalhos, noindex, console sem erros de CSP |
| Regra de arquitetura                       | Testada com violações de propósito: `lib → components` e `feature A → feature B` são barradas                            |
| Build                                      | Todas as rotas estáticas (`/`, `/robots.txt`, `/icon.svg`, 404)                                                          |
| Lighthouse (celular simulado, 3 execuções) | Acessibilidade **100** · Boas práticas **100** · SEO **100** · LCP **0,8 s** · Performance **0,86–0,93** (ver §3)        |

## 3. Revisão crítica

1. **Performance abaixo de 95 nesta máquina.** O LCP é ótimo (0,8 s); o que derruba a nota é o tempo de
   bloqueio (325–610 ms) causado pela hidratação do React. O Lighthouse simula celular dividindo a CPU por 4,
   e esta máquina está abaixo da referência dele (índice 660–920). Execuções do _mesmo_ build variaram de 0,85
   a 0,93. **A primeira execução no GitHub Actions é que vai dizer o número real.** Se lá também ficar
   abaixo de 95, o portão bloqueia a S1 e eu proponho as otimizações da seção 5 antes de seguir.
2. **A meta de 90 KB de JS estava errada no planejamento.** O runtime do Next 16 + React 19 sozinho já envia
   ~139 KB, mesmo numa página sem nenhum componente interativo (medido com e sem Cache Components: igual).
   Corrigi o doc 06: o orçamento agora é 160 KB e serve para barrar crescimento.
3. **CSP com `'unsafe-inline'` em scripts.** Decisão consciente: nonce exigiria renderizar cada página no
   servidor, perdendo o site estático. O risco é baixo porque o site não mostra HTML enviado por usuários.
   Reavaliar quando o SRI do Next deixar de ser experimental.
4. **Vercel Hobby × uso comercial (D8).** Conferido hoje nos Termos de Serviço da Vercel (§4 "Hobby
   Plan"): o plano gratuito é só para uso "pessoal ou não comercial". Uma resposta na comunidade da Vercel
   indica que um site que divulga serviços comerciais já conta como comercial. Enquanto o site for só
   conteúdo gratuito + newsletter, o risco é baixo; **ao ligar loja, afiliados ou premium, migrar para o Pro**
   (preço vigente em vercel.com/pricing).
5. **Domínio ainda não registrado.** O código já usa `https://armaduramental.com.br` como URL canônica
   padrão; se o domínio final mudar, basta a variável `NEXT_PUBLIC_SITE_URL`.

## 4. Guia: colocar no GitHub e na Vercel (você faz, ~15 min)

**GitHub**

1. Em github.com → **New repository** → nome `armadura-mental-site` → **Private** → sem README,
   sem .gitignore (o projeto já tem) → **Create repository**.
2. No terminal do Claude Code, digite (troque `SEU-USUARIO`):
   ```
   ! git -C "C:/Users/josea/Documents/projetos_claude/ArmaduraMental-Site" remote add origin https://github.com/SEU-USUARIO/armadura-mental-site.git
   ! git -C "C:/Users/josea/Documents/projetos_claude/ArmaduraMental-Site" push -u origin main
   ```
   Na primeira vez abre uma janela do navegador para você entrar no GitHub.
3. Na aba **Actions** do repositório, o workflow **CI** começa sozinho. Me diga se ficou verde ou vermelho
   (eu leio o resultado com você).

**Vercel**

1. vercel.com → **Sign up with GitHub** → plano **Hobby**.
2. **Add New → Project** → importe `armadura-mental-site`. O framework é detectado sozinho; não mude nada.
3. Antes de **Deploy**, em **Environment Variables** adicione `SITE_INDEXABLE` = `false`.
4. **Deploy.** Você recebe um endereço `*.vercel.app`; me envie para eu conferir os cabeçalhos e a página.
5. Domínio: quando registrar `armaduramental.com.br` no registro.br, em **Settings → Domains** adicione-o; a
   Vercel mostra os registros DNS para copiar no painel do registro.br.

A partir daí, todo PR gera um endereço de prévia próprio (fora do Google), e a `main` vai para produção.

## 5. Sugestões de refatoração e próximos passos

- **Se o Lighthouse do CI ficar abaixo de 95:** (a) testar o React Compiler; (b) adiar a hidratação de
  partes não interativas; (c) medir com o PageSpeed Insights no domínio real antes de mudar a arquitetura.
- **S-41 antecipável:** gerar também o `Color.kt` do app a partir do `tokens.json`. Hoje a sincronia é
  garantida por teste (o teste falha se as cores divergirem), não por geração.
- **Atualizações:** Next, React e Payload estão em ritmo rápido; sugiro revisar dependências no início de
  cada sprint (Dependabot no GitHub, configurável na S1).
- **S1 (próxima, aguarda seu OK):** componentes do design system, cabeçalho/rodapé, Home do wireframe com
  dados de exemplo, SEO base (JSON-LD, imagem OG automática).
