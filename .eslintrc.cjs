module.exports = {
  ignorePatterns: ["dist/**", "node_modules/**", "test-results/**", "playwright-report/**"],
  env: { browser: true, es2022: true },
  extends: ["eslint:recommended"],
  plugins: ["react-hooks"],
  parserOptions: { ecmaVersion: "latest", sourceType: "module", ecmaFeatures: { jsx: true } },
  rules: {
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",
    "no-unused-vars": ["error", { argsIgnorePattern: "^_" }]
  }
};
