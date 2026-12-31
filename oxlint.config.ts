import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  options: {
    // Run `tsc --noEmit` separately; avoids blocking lint on missing `@types/bun` in test files.
    typeCheck: false,
  },
  ignorePatterns: [
    ...(cloudflare.ignorePatterns ?? []),
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".agents/**",
    ".claude/**",
    "public/sw*",
    "public/swe-worker*",
  ],
  rules: {
    // Temporarily disabled baseline rules during @cloudflare/oxlint-config migration.
    // Re-enable incrementally in follow-up PRs.
    "@nkzw/no-instanceof": "off",
    "eslint/curly": "off",
    "eslint/no-promise-executor-return": "off",
    "import/consistent-type-specifier-style": "off",
    "import/no-namespace": "off",
    "quality/no-chained-type-assertions": "off",
    "react/button-has-type": "off",
    "react/no-unknown-property": "off",
    "typescript/array-type": "off",
    "typescript/consistent-type-imports": "off",
    "typescript/no-floating-promises": "off",
    "typescript/no-import-type-side-effects": "off",
    "typescript/no-misused-promises": "off",
    "typescript/no-non-null-assertion": "off",
    "typescript/no-unnecessary-type-assertion": "off",
    "typescript/no-unsafe-type-assertion": "off",
    "typescript/use-unknown-in-catch-callback-variable": "off",
    "unicorn/catch-error-name": "off",
    "unicorn/consistent-function-scoping": "off",
    "unicorn/numeric-separators-style": "off",
    "unicorn/prefer-dom-node-append": "off",
    "unicorn/prefer-number-properties": "off",
    "unicorn/prefer-set-has": "off",
    "unicorn/prefer-string-raw": "off",
    "unicorn/prefer-string-replace-all": "off",
    "unicorn/text-encoding-identifier-case": "off",
  },
  overrides: [
    {
      files: ["**/*.{ts,tsx}"],
      rules: {
        // Override @cloudflare/oxlint-config TS-file override temporarily.
        "typescript/no-floating-promises": "off",
      },
    },
    {
      files: ["**/*.{test,spec}.{ts,tsx}", "**/__tests__/**/*.{ts,tsx}"],
      rules: {
        // Test files import `bun:test` without `@types/bun` installed.
        "typescript/no-unsafe-call": "off",
      },
    },
  ],
});
