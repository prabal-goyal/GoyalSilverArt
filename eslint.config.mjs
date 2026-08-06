import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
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
