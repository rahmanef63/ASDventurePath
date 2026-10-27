// TypeScript 7 errors on side-effect imports of untyped files (TS2882).
// Next's own global.d.ts only declares *.module.css, so plain CSS imports need this.
declare module "*.css";
