const scripts = require('@hpe/project-scripts');

module.exports = {
  ...scripts.eslint,
  extends: scripts.eslint.extends.filter(
    (config) => config !== 'prettier/react',
  ),
  parser: null,
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
};
