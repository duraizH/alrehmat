module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', 'dist-ssr', '.eslintrc.cjs'],
  overrides: [
    { files: ['scripts/**', 'vite.config.js', 'tailwind.config.js', 'postcss.config.js', 'src/entry-server.jsx'], env: { node: true } },
    { files: ['src/Components/ui/Icons.jsx'], rules: { 'react/prop-types': 'off' } },
  ],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    // React 18 passes these lowercase HTML attributes through unchanged.
    'react/no-unknown-property': ['error', { ignore: ['fetchpriority', 'closedby'] }],
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
}
