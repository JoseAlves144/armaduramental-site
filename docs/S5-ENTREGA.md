# S5 · Aplicativo + Contato — entrega

> 2026-12-09 · decisões aprovadas: 1A (lista do app com beta opcional), 2A (formulário de contato),
> 3A (Comunidade adiada até o 1º desafio real), 4A (capturas automáticas do app), preço: "o beta é gratuito".

## 1. O que entrou

| Item | Entrega                                                                                                                                                                                                                                                                                      |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S-36 | Coleção **Recursos do app** (rascunho + publicação; situação Lançado/Em construção/Próximo; destaque na Home) e global **Página do app** (link da Google Play, capturas, FAQ). Página `/aplicativo` conforme o wireframe.                                                                    |
| S-37 | Roadmap em três colunas a partir da situação de cada recurso; FAQ com JSON-LD `FAQPage`; `MobileApplication` só quando houver link da Google Play.                                                                                                                                           |
| S-38 | **Lista do app** sobre a newsletter: listas `newsletter` e `app` por inscrito, consentimento próprio (`APP_CONSENT`), double opt-in por lista, caixa "Quero testar o beta", lista separada no Brevo (`BREVO_APP_LIST_ID`). Inscritos antigos continuam na carta (migração preenche `lists`). |
| S-39 | **Contato** (`features/contact`): formulário sem JavaScript, campo-isca, 3 mensagens/hora por origem, mensagens no painel ("Mensagens de contato", marcar como respondida), aviso por e-mail com "responder para" quem escreveu; retenção de 12 meses na tarefa diária.                      |
| —    | `/aplicativo/privacidade`: política do app escrita a partir do código (sem permissão de internet, SQLCipher + Keystore, backup automático do Android desligado, backup com senha, permissões do WorkManager explicadas).                                                                     |
| —    | Política de Privacidade do site atualizada (lista do app, contato, retenção). Home, `/comece` e páginas de livro ligam para o app quando `/aplicativo` estiver no ar.                                                                                                                        |

## 2. Como entra no ar (dois passos, igual à S4)

1. Este deploy cria as coleções, o FAQ e os 16 recursos em **rascunho**. Nada aparece no menu: `/aplicativo` e
   `/contato` só entram no menu, no rodapé e no sitemap quando estiverem em `LIVE_ROUTES`.
2. O autor revisa os recursos e o FAQ no painel, publica, cria a lista "App" no Brevo (número em
   `BREVO_APP_LIST_ID`). Depois eu incluo `/aplicativo` e `/contato` em `LIVE_ROUTES`.

Enquanto os recursos estiverem em rascunho, a seção do app na Home aparece sem a lista de destaques.

## 3. Verificações

- 249 testes unitários; 113 de navegador (computador e celular) passando, 18 deles novos; lint, tipos e formatação OK.
- axe (WCAG 2.2 AA): zero violações em `/aplicativo`, `/aplicativo/privacidade` e `/contato`.
- JavaScript: 155,6 KB nas páginas novas (limite 160 KB). Capturas em WebP de 16 a 26 KB, carregadas sob demanda.
- Fora do escopo: Comunidade (adiada), download direto do APK, relacionamento recurso ↔ artigo/livro (S-35).

## 4. Lançamento (2026-12-12)

- Recursos revisados e publicados pelo autor (10 lançados); FAQ revisado; lista "App" criada no Brevo.
- `/aplicativo` e `/contato` entraram em `LIVE_ROUTES`: menu, rodapé, Home, `/comece`, páginas de livro e sitemap.
