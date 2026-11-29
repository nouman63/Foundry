import js from "@eslint/js";
import globals from "globals";
export default [
  {
    ignores: [
      "node_modules/**",
      "work/**",
      ".npm-cache/**",
      "dist/**",
      ".amplify/**",
      "amplify_outputs.json",
      "amplify/**/*.ts",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
    },
    rules: { "no-unused-vars": ["error", { caughtErrors: "none" }] },
  },
];
