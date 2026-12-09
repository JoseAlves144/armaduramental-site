# features/app-showcase

Página do app (S5): `/aplicativo` (recursos, ciência, telas, roadmap, FAQ e lista do app), a seção da Home e a
política de privacidade do app (`/aplicativo/privacidade`, exigida pela Google Play).

- `domain/` tipos e regras puras: destaques da Home, roadmap em três colunas, capturas (painel ou padrão)
- `ui/` `AppShowcase` (Home) e as seções da página (`AppFeatureGrid`, `AppRoadmap`, `AppScreens`, `AppHeroScreen`)
- dados: coleção "Recursos do app" + global "Página do app" no Payload (services/payload/app.ts); conteúdo
  inicial em content/app.ts; capturas padrão em public/aplicativo/telas (telas reais do app, dados de exemplo)

A lista do app usa a newsletter (lista "app", com consentimento e confirmação próprios): features/newsletter.
