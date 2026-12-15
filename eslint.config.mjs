import vue from 'eslint-plugin-vue'
import ts from '@typescript-eslint/parser'

export default [
  ...vue.configs['flat/vue2-essential'],
  { files: ['**/*.ts'], languageOptions: { parser: ts } },
  { files: ['**/*.vue'], languageOptions: { parserOptions: { parser: ts } } },
]
