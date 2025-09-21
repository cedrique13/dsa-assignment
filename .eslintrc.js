module.exports = {
  env: {
    browser: true,
    commonjs: true,
    es2021: true,
    node: true,
    jest: true,
  },
  extends: ["standard"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {
    "no-console": "off", // Allow console.log for demo purposes
    "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    "prefer-const": "error",
    "no-var": "error",
    "object-shorthand": "error",
    "prefer-arrow-callback": "error",
    "prefer-template": "error",
    quotes: ["error", "double"], // Use double quotes
    semi: ["error", "always"], // Always use semicolons
    "comma-dangle": ["error", "always-multiline"], // Trailing commas in multiline
    "space-before-function-paren": "off", // Allow space before function paren
    "no-trailing-spaces": "error", // No trailing spaces
    "generator-star-spacing": ["error", "after"], // Space after * in generators
  },
  globals: {
    process: "readonly",
  },
};
