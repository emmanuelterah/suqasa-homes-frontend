/**
 * Shared ESLint flat config for every app and package in the monorepo.
 * Enforces a 100 character line limit and allows only JSDoc block comments.
 */
import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import tseslint from 'typescript-eslint';

/**
 * Report any comment that is not a JSDoc block, so documentation lives in docstrings.
 */
const onlyDocComments = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Allow only JSDoc (/** ... */) comments' },
    messages: { plain: 'Use a JSDoc docstring instead of a comment.' },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          const isDoc = comment.type === 'Block' && comment.value.startsWith('*');
          if (!isDoc) {
            context.report({ loc: comment.loc, messageId: 'plain' });
          }
        }
      },
    };
  },
};

export default tseslint.config(
  {
    ignores: ['**/node_modules/**', '**/.next/**', '**/next-env.d.ts'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...nextVitals,
  {
    plugins: { suqasa: { rules: { 'only-doc-comments': onlyDocComments } } },
    rules: {
      'suqasa/only-doc-comments': 'error',
      '@next/next/no-html-link-for-pages': 'off',
      'max-len': ['error', { code: 100, ignoreUrls: false, ignoreStrings: false }],
      'no-console': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'react/no-danger': 'error',
      'react/jsx-no-target-blank': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: { parser: tseslint.parser },
    rules: { '@typescript-eslint/consistent-type-imports': 'error' },
  },
  {
    files: ['**/RemoteImage/RemoteImage.tsx'],
    rules: { '@next/next/no-img-element': 'off' },
  },
);
