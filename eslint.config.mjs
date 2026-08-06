import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tseslint from "typescript-eslint";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Strict, type-checked TypeScript linting — catches unsafe `any` usage,
  // unhandled promises, unnecessary type assertions, etc. Needs real
  // type info, so it's scoped to actual TS files and points at tsconfig.
  ...tseslint.configs.strictTypeChecked.map((config) => ({
    ...config,
    files: ["**/*.ts", "**/*.tsx"],
  })),
  ...tseslint.configs.stylisticTypeChecked.map((config) => ({
    ...config,
    files: ["**/*.ts", "**/*.tsx"],
  })),
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    // shadcn/ui is vendored, generated code — we don't hand-tune it to
    // satisfy our own strictness (that fights `shadcn add`/updates every
    // time it re-generates). It still gets the base Next.js + TS rules
    // above, just not the strict-type-checked layer.
    files: ["src/components/ui/**"],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    // Project rule: no raw <a> or <img> — always next/link and next/image.
    // <img> is also caught by eslint-config-next's @next/next/no-img-element;
    // this adds the equivalent rule for <a>, which Next doesn't restrict by
    // default (Link works fine for external/tel/mailto hrefs too).
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.name='a']",
          message:
            "Use next/link's <Link> instead of a raw <a> tag — it renders an <a> under the hood and works for internal, external, tel:, and mailto: hrefs alike.",
        },
        {
          selector: "JSXOpeningElement[name.name='img']",
          message: "Use next/image's <Image> instead of a raw <img> tag.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
