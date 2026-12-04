import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

/**
 * Regras de dependência da Clean Architecture (docs/01-ARQUITETURA.md §4).
 * Um import que fere a arquitetura vira erro de lint e quebra o CI.
 */
const ELEMENTS = [
  { type: "app", pattern: "app" },
  { type: "feature", pattern: "features/*", capture: ["feature"] },
  { type: "component", pattern: "components" },
  { type: "service", pattern: "services" },
  { type: "cms", pattern: "cms" },
  { type: "lib", pattern: "lib" },
  { type: "hooks", pattern: "hooks" },
  { type: "types", pattern: "types" },
  { type: "styles", pattern: "styles" },
  { type: "content", pattern: "content" },
  { type: "scripts", pattern: "scripts" },
  { type: "tests", pattern: "tests" },
].map((element) => ({ ...element, partialMatch: false }));

const allow = (from, to) => ({
  from: { element: { types: from } },
  allow: { to: { element: { types: to } } },
});

const boundariesConfig = {
  files: ["**/*.{ts,tsx,mts}"],
  plugins: { boundaries },
  settings: {
    "boundaries/elements": ELEMENTS,
    "import/resolver": { typescript: { alwaysTryTypes: true } },
  },
  rules: {
    "boundaries/dependencies": [
      2,
      {
        default: "disallow",
        message:
          "Arquitetura: '{{ from.element.types.[0] }}' não pode importar '{{ to.element.types.[0] }}' (ver docs/01-ARQUITETURA.md §4).",
        policies: [
          // Pacotes npm e módulos do Node são livres; o que importa é a direção entre as camadas.
          { allow: { to: { module: { origin: ["external", "core"] } } } },
          // app/ é a raiz de composição: só ela escolhe as implementações (services) e as entrega às features.
          allow(
            ["app"],
            ["app", "feature", "component", "service", "lib", "hooks", "types", "styles", "content", "cms"],
          ),
          // Uma feature só enxerga a si mesma; integração entre features passa pela página (app/).
          {
            from: { element: { type: "feature" } },
            allow: {
              to: { element: { type: "feature", captured: { feature: "{{ from.element.captured.feature }}" } } },
            },
          },
          allow(["feature"], ["component", "lib", "hooks", "types"]),
          allow(["component"], ["component", "lib", "hooks", "types"]),
          allow(["service"], ["service", "feature", "content", "lib", "types"]),
          // Conteúdo inicial usa os tipos dos domínios e os construtores puros de lib/ (editor, referências).
          allow(["content"], ["content", "feature", "lib", "types"]),
          // O CMS aplica regras do domínio (tempo de leitura, limite de blocos) ao salvar.
          allow(["cms"], ["cms", "feature", "lib", "types"]),
          // styles/ só contém dados (tokens.json); lib/design-tokens é quem os lê.
          allow(["lib"], ["lib", "types", "styles"]),
          allow(["hooks"], ["hooks", "lib", "types"]),
          // scripts/seed.ts grava o conteúdo inicial (content/) no CMS.
          allow(["scripts"], ["lib", "content"]),
          allow(["tests"], ["app", "feature", "component", "service", "cms", "lib", "hooks", "types", "scripts"]),
        ],
      },
    ],
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  boundariesConfig,
  // Links internos passam pelo AppLink (pré-carrega só rotas que existem).
  {
    files: ["**/*.{ts,tsx}"],
    ignores: ["components/ui/AppLink.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        { paths: [{ name: "next/link", message: "Use AppLink de @/components/ui/AppLink." }] },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".lighthouseci/**",
    "playwright-report/**",
    "test-results/**",
    // Gerados pelo Payload (migrations:create, generate:types, generate:importmap): não editar à mão.
    "migrations/2*",
    "types/payload-types.ts",
    "app/(payload)/admin/importMap.js",
  ]),
]);

export default eslintConfig;
