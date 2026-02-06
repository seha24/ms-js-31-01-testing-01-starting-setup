import js from '@eslint/js';
import globals from 'globals';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    // 1. Tell ESLint which files this configuration applies to
    files: ['**/*.js', '**/*.mjs'],
  },
  js.configs.recommended, // 2. Use the standard "Recommended" rules
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser, // Recognizes 'window', 'document'
        ...globals.node, // Recognizes 'process', 'require'
        ...globals.jest, // Recognizes 'test', 'expect', 'describe'
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
      quotes: ['error', 'single'],
      semi: 'error',
      'no-undef': 'off',

      // To test autocomplete: type ' and press Ctrl+Space on the line below
    },
  },
];
