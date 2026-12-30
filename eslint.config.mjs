import globals from 'globals';
import { configs } from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import prettierPlugin from 'eslint-plugin-prettier/recommended';
import hooksPlugin from 'eslint-plugin-react-hooks';
import { flatConfigs as importConfigs } from 'eslint-plugin-import-x';

export default [
  { ignores: ['node_modules/**', '.cache/**', 'public/**', '.yarn/**'] },
  importConfigs.recommended,
  importConfigs.react,
  importConfigs.typescript,
  ...configs.recommended,
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat['jsx-runtime'],
  hooksPlugin.configs.flat['recommended-latest'],
  {
    languageOptions: {
      globals: globals.browser
    },
    settings: {
      react: {
        version: 'detect'
      }
    }
  },
  {
    files: ['gatsby-*.js'],
    languageOptions: {
      globals: globals.node,
      sourceType: 'commonjs'
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off'
    }
  },
  prettierPlugin
];
