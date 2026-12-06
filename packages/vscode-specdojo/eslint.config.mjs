import tseslint from "typescript-eslint";
import prettierConfig from "eslint-config-prettier";

// Same base rules as the SpecDojo repository's eslint.config.js.
export default tseslint.config(
  { ignores: ["node_modules/**", "out/**", "out-test/**", "**/*.d.ts"] },
  {
    files: ["src/**/*.ts", "test/**/*.ts"],
    extends: tseslint.configs.recommended,
    rules: {
      "prefer-const": "error",
      eqeqeq: ["error", "always"],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  {
    // markdown-it has no type declarations here; the preview plugin receives untyped objects.
    files: ["src/extension.ts", "src/chat-preview.ts"],
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
  prettierConfig,
);
