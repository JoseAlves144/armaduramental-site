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
          allow(["app"], ["app", "feature", "component", "lib", "hooks", "types", "styles", "content", "cms"]),
          // Uma feature só enxerga a si mesma; integração entre features passa pela página (app/).
          {
            from: { element: { type: "feature" } },
            allow: {
              to: { element: { type: "feature", captured: { feature: "{{ from.element.captured.feature }}" } } },
            },
          },
          allow(["feature"], ["component", "lib", "hooks", "types"]),
          allow(["component"], ["component", "lib", "hooks", "types"]),
          allow(["service"], ["service", "feature", "lib", "types"]),
          allow(["cms"], ["cms", "lib", "types"]),
          // styles/ só contém dados (tokens.json); lib/design-tokens é quem os lê.
          allow(["lib"], ["lib", "types", "styles"]),
          allow(["hooks"], ["hooks", "lib", "types"]),
          allow(["scripts"], ["lib"]),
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
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".lighthouseci/**",
    "playwright-report/**",
    "test-results/**",
  ]),
]);

export default eslintConfig;
