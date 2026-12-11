// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');
const reactNative = require('eslint-plugin-react-native');
const tseslint = require('typescript-eslint');

// Feature modules expose only their barrel (index.ts); deep relative imports are banned.
const BASE_RESTRICTED_PATTERNS = [
  {
    group: ['@/features/*/*'],
    message: 'Import a feature only through its public index.ts (e.g. "@/features/vibes").',
  },
  {
    group: ['../../*'],
    message: 'Relative imports may go up at most one level. Use the "@/" alias instead.',
  },
];

const restrictedImports = (extraPatterns = [], paths = []) => [
  'error',
  { paths, patterns: [...BASE_RESTRICTED_PATTERNS, ...extraPatterns] },
];

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'coverage/*', '.expo/*', 'ios/*', 'android/*', 'docs/*'],
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
      ],
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
    },
  },
  {
    plugins: { 'react-native': reactNative },
    settings: {
      'import/resolver': {
        typescript: { project: './tsconfig.json' },
      },
    },
    rules: {
      'no-console': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'react-native/no-inline-styles': 'error',
      'react-native/no-unused-styles': 'warn',
      'react-native/no-color-literals': 'error',
      'import/no-cycle': 'error',
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index'], 'type'],
          pathGroups: [
            { pattern: 'react', group: 'builtin', position: 'before' },
            { pattern: 'react-native', group: 'builtin', position: 'before' },
            { pattern: '@/**', group: 'internal' },
            { pattern: './*.styles', group: 'type', position: 'before' },
          ],
          pathGroupsExcludedImportTypes: ['react', 'react-native', 'type'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'no-restricted-imports': restrictedImports(),
    },
  },
  {
    // shared/ is a lower layer: it must never depend on features.
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': restrictedImports([
        { group: ['@/features', '@/features/*'], message: 'shared/ must not import features/.' },
      ]),
    },
  },
  {
    // The recommendation engine is pure TypeScript: no React, React Native or stores.
    files: ['src/features/recommendations/engine/**/*.ts'],
    rules: {
      'no-restricted-imports': restrictedImports(
        [
          { group: ['react-native', 'react-native/*'], message: 'engine/ must stay pure.' },
          { group: ['@/store', '@/store/*'], message: 'engine/ must not read stores.' },
        ],
        [{ name: 'react', message: 'engine/ must stay pure.' }],
      ),
    },
  },
  {
    // The __DEV__-guarded logger is the single sanctioned console wrapper.
    files: ['src/shared/utils/logger.ts'],
    rules: { 'no-console': 'off' },
  },
  {
    // Node config files run outside the app bundle.
    files: ['*.config.js', 'jest/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { __dirname: 'readonly', module: 'writable', require: 'readonly' },
    },
  },
  prettierConfig,
]);
