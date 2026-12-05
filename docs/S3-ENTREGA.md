# S3 — Funil (MVP público) · Entrega

Data: 05/12/2026 · Itens S-24 a S-30 do backlog (docs/07).

## 1. O que foi entregue

| Item | Entrega                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S-24 | Coleções **Inscritos** e **Registros de consentimento**: só leitura no painel; ninguém cria, edita ou apaga por lá. O consentimento é imutável e guarda o texto exato, a versão, o IP cifrado (HMAC) e o navegador. Anti-spam sem captcha: campo-isca, 5 inscrições por hora por origem e 2 min entre e-mails para o mesmo endereço.                                                                                                                                                      |
| S-25 | Brevo (API REST v3, sem SDK). Double opt-in: o link de confirmação vale 48 h, é aleatório, de uso único e guardado só como hash. A confirmação só acontece no clique, nunca ao abrir o link, porque antivírus abrem links sozinhos. Fora da Vercel, os e-mails saem no terminal; na Vercel sem chave, o formulário fica fechado.                                                                                                                                                          |
| S-26 | Protocolo de 30 dias entregue por link assinado (30 dias). O PDF fica fora de `public/` e só baixa quem está inscrito e confirmado; depois de sair da lista, o link para de funcionar. Na própria tela de confirmação há o botão de baixar.                                                                                                                                                                                                                                               |
| S-27 | `/comece` (substitui o Linktree): fundamentos, artigo da semana, formulário com origem `comece` e links para acompanhar.                                                                                                                                                                                                                                                                                                                                                                  |
| S-28 | `/politica-de-privacidade`, `/termos-de-uso` e `/lgpd` com pedido de exclusão. A resposta é sempre a mesma, para não revelar quem está na lista, e a exclusão é confirmada por e-mail (link de 24 h). Excluir significa anonimizar e-mail e dados, removendo também do Brevo; o registro de consentimento fica, sem o e-mail, como prova exigida por lei. Retenção: inscrição não confirmada é anonimizada em 30 dias por uma tarefa diária (cron da Vercel protegido por `CRON_SECRET`). |
| S-29 | Vercel Web Analytics, sem cookies e sem o pacote npm (só a tag; os endereços vão sem `?token=`). Sitemap com as páginas novas. A indexação é liberada com `SITE_INDEXABLE=true` no lançamento. A Search Console fica com você (DNS).                                                                                                                                                                                                                                                      |
| S-30 | `/sobre` com o manifesto da plataforma de marca.                                                                                                                                                                                                                                                                                                                                                                                                                                          |

Páginas de resultado: `/aviso/[codigo]` (enviado, link vencido, saiu da lista etc.) e `/newsletter/confirmado`. Todas ficam fora do Google.

## 2. Verificações

- 207 testes unitários e 85 testes de navegador passando (computador e celular; 1 pulado, como na S2). Lint, tipos e formatação OK.
- Fluxo real no build de produção:
  - inscrever → ler o e-mail de teste → confirmar → baixar o PDF (200, 541 KB);
  - token adulterado devolve 303 para `/comece`;
  - link de confirmação reutilizado é recusado;
  - sair da lista faz o download parar (303);
  - o pedido LGPD anonimiza e mantém o consentimento, conferido no banco.
- axe (WCAG 2.2 AA): zero violações em `/comece` e nas páginas legais, nos temas claro e escuro.
- **JS: 155,6 KB em todas as páginas**, igual à S2 (orçamento 160 KB). `/comece` entrou no Lighthouse CI.
- PDF do Protocolo corrigido na marca: "média de 66 dias" virou "mediana de 66 dias" (Lally 2010). O original está guardado.

## 3. Revisão crítica

1. **Os formulários não têm JavaScript, e isso foi decisão de orçamento.** Com React no navegador (estado do formulário e botão "Enviando…"), o site inteiro subia para 164 KB, porque o Turbopack junta os componentes interativos num pacote compartilhado. A troca foi:
   - o resultado aparece numa página de aviso, e não no lugar do formulário;
   - o botão não mostra "Enviando…";
   - o filtro de "preenchimento rápido demais" saiu, porque precisava de JS; ficaram o campo-isca, os limites e a confirmação por e-mail.
2. **"Eventos de clique" do S-27 viraram visitas.** Eventos customizados exigem Vercel Pro. A conversão é medida pela visita a `/aviso/enviado` e pela origem gravada em cada inscrito (`comece`, `home`, `artigo:slug`).
3. **O contato no Brevo não leva a origem** (atributo ORIGEM). Ela fica só no nosso banco, para não depender de configurar atributos no Brevo.
4. **A isca é um registro no código, não uma coleção do CMS.** Com um único material, uma coleção seria peso morto; quando houver o segundo, vale migrar.
5. **Um código de aviso inventado mostra a 404 com status 200 + noindex** (streaming do Cache Components), o mesmo comportamento registrado na S2. Nada linka para lá.
6. **Nada foi testado contra o Brevo de verdade.** O código segue a documentação da API v3 e tem testes com dublês. O primeiro envio real deve ser feito por você, com o seu e-mail, logo depois de configurar a chave.

## 4. Sugestões de refatoração (não aplicadas)

- Quando houver segunda isca: coleção `LeadMagnets` no CMS, com o arquivo no Blob.
- Se o plano da Vercel mudar para Pro: eventos de clique na `/comece`.
- Limite por origem hoje é contado no banco (consentimentos da última hora). Se houver abuso, trocar por um limitador na borda (Vercel Firewall).

## 5. O que fica com você

Ver `Respostas/Resposta Site-S3-01.txt`: domínio, Brevo, variáveis na Vercel, Search Console, lançamento e e-mail de contato LGPD.

## 6. Atualização — domínio (05/12/2026)

- `armaduramental.com.br` já pertencia a terceiros (registro até 01/06/2027). Domínio comprado:
  **armaduramental.com**, ligado na Vercel.
- Endereço oficial: `https://www.armaduramental.com` (a Vercel redireciona o domínio sem www para ele).
  Remetente da carta: `carta@armaduramental.com`. Contato LGPD: `armaduramental@gmail.com`.
- `NEXT_PUBLIC_SITE_URL` não precisa ser definida: o padrão do código já é o domínio oficial.
