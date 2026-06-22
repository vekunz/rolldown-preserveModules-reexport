# Repro: Rolldown drops re-exports of imported bindings with `preserveModules`

Minimal reproduction for https://github.com/rolldown/rolldown/issues/9122

## Setup

```sh
npm install
npm run build
```

## Expected

`dist/wrapper.js` should export all three symbols re-exported by `src/wrapper.js`:

```js
export { MyComponent, StateCode, getStateCodeFromHttpStatus };
```

## Actual

`dist/wrapper.js` only exports `MyComponent`. The re-exported symbols are silently dropped:

```js
export { MyComponent };
```

`dist/index.js` does export all three symbols, but bypasses `wrapper.js` entirely —
it imports `StateCode` and `getStateCodeFromHttpStatus` directly from `state-codes.js`.
This breaks any consumer who imports via the `./wrapper` path (e.g. a `package.json`
`"exports"` sub-entry pointing to `dist/wrapper.js`).

## Notes

- `treeshake: false` in the config does **not** fix the issue.
- Reproduced with rolldown v1.1.2.

## Workaround

Assign each re-exported symbol to a local `const` before exporting:

```js
// ❌ Broken — Rolldown drops these from dist/wrapper.js
export { StateCode, getStateCodeFromHttpStatus } from './state-codes.js';

// ✅ Works — local const binding forces inclusion in the output
import { StateCode as _StateCode, getStateCodeFromHttpStatus as _fn } from './state-codes.js';
export const StateCode = _StateCode;
export const getStateCodeFromHttpStatus = _fn;
```
