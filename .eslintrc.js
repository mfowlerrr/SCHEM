module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  parser: '@typescript-eslint/parser', // <- use this for TypeScript
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  plugins: [
    'react',
    'react-hooks',
    'jsx-a11y',
    '@typescript-eslint', // <- add TypeScript plugin here
  ],
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:jsx-a11y/recommended',
    'plugin:@typescript-eslint/recommended', // <- add TypeScript recommended rules
    'plugin:prettier/recommended', // optional Prettier integration
  ],
  rules: {
    'react/react-in-jsx-scope': 'off', // not needed for React 17+
    'react/prop-types': 'off', // usually off with TypeScript
    '@typescript-eslint/explicit-module-boundary-types': 'off', // optional
    'prettier/prettier': ['error', { singleQuote: true, semi: true }],
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
}
