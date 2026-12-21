# AGENTS.md

Instructions for AI coding agents (including Google Jules) working in this repository.

## Project Overview
- Zero-dependency ES Module (`"type": "module"`) Node.js project.
- Source code lives in `src/calculator.js`.
- Tests live in `test/calculator.test.js` and run via Node's built-in test runner.

## Commands
- Run all unit tests:
  ```bash
  npm test
  ```

## Coding Guidelines
1. Keep the project zero-dependency — do not install external npm packages.
2. Keep exported functions pure (do not mutate the input `account` or `subscriptions` objects).
3. Round all currency/credit numbers to 2 decimal places to avoid floating-point drift.
4. Preserve JSDoc annotations on exported functions.

## Pull Request Expectations
- Every bug fix must include targeted unit tests in `test/calculator.test.js`.
- Run `npm test` and confirm all tests pass before finishing.
- Update `README.md` (including removing completed items from `TODO` and adding usage examples if helpful).
