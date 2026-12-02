# @gosite/kapadokya

The GoSite Kapadokya design component library. Each file in `exports/` becomes one public subpath, and `dist/` is build output.

Design proposals for the library live in `docs/pdrs/kapadokya/`.

## Component work

Invoke the `kapadokya-components` skill. It is the source of truth for file layout, imports, props, styling, spacing tokens, composition, tests, examples, stories, and README conventions.

## Build/Test

Run tasks through Nx, scoped to `@gosite/kapadokya` (prefix with the package manager, e.g. `pnpm nx`; don't run these on other workspaces):

```sh
pnpm nx run @gosite/kapadokya:typecheck
pnpm nx run @gosite/kapadokya:lint
pnpm nx run @gosite/kapadokya:build
pnpm nx run @gosite/kapadokya:test
pnpm nx run @gosite/kapadokya:test:node
```
