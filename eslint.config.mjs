import coreWebVitals from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

// ESLint 10 flat config. eslint-config-next@16 ships native flat exports, so
// FlatCompat is not needed (and does not work against the legacy `next/*` names).
export default [
  ...coreWebVitals,
  ...typescript,
  {
    ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts'],
  },
];
