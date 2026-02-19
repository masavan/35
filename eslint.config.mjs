import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
      ignores:[
          'node_modules',
          'dist',
          'build',
          'coverage',
          '*.config.js'
      ],
      files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
      plugins: {
          js,
          '@stylistic': stylistic,
          import: importPlugin, },
      extends: ["js/recommended"],
      rules: {
          'no-console': 'warn',
          'no-else-return': 'off',
          'prefer-const': 'error',
          '@typescript-eslint/no-explicit-any': 'error',
          '@stylistic/semi': ['error', 'always'],
          '@stylistic/quotes': ['error', 'single'],
      },
      languageOptions: {
          globals: globals.browser
      },


      },
  tseslint.configs.recommended,
]);
