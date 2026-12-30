import globals from 'globals';
import reactPlugin from 'eslint-plugin-react';
import babelParser from '@babel/eslint-parser';
import prettierPlugin from 'eslint-plugin-prettier/recommended';
import hooksPlugin from 'eslint-plugin-react-hooks';
import importPlugin from 'eslint-plugin-import-x';

export default [
  importPlugin.flatConfigs.recommended,
  importPlugin.flatConfigs.react,
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat['jsx-runtime'],
  hooksPlugin.configs.flat['recommended-latest'],
  {
    ignores: ['node_modules/**'],
    languageOptions: {
      globals: {
        ...globals.browser
      },
      parser: babelParser,
      parserOptions: {
        babelOptions: {
          presets: [['@babel/preset-react', { runtime: 'automatic' }]]
        },
        requireConfigFile: false
      }
    },
    settings: {
      react: {
        version: 'detect'
      },
      'import-x/resolver': {
        node: {
          paths: ['./src/']
        }
      }
    }
  },
  prettierPlugin
];
