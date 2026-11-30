import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'

export default [
  {
    ignores: [
      'allure-report/',
      'allure-results/',
      'blob-report/',
      'build/',
      'coverage/',
      'jest-html-reporters-attach/',
      'playwright-report/',
      'reports/',
      'test-results/'
    ]
  },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  { files: ['{specs,tests}/**/*.ts'], languageOptions: { globals: globals.jest } },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  eslintPluginPrettierRecommended
]
