import { createRequire } from "node:module";
import { defineConfig, globalIgnores } from "eslint/config";

// The Next.js preset's TypeScript lint parser still needs the TypeScript 6 API.
const requireFromLintWorkspace = createRequire(new URL("./tools/eslint/package.json", import.meta.url));
const nextVitals = requireFromLintWorkspace("eslint-config-next/core-web-vitals");
const nextTs = requireFromLintWorkspace("eslint-config-next/typescript");

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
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
