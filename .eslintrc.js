export default {
  env: {
    browser: true,
    es2021: true,
  },
  extends: ['eslint:recommended'],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  rules: {},
  ignorePatterns: [
    'dist/**',
    'declarations.d.ts',
    'node_modules/**',
    'webpack.config.js',
  ],
};
