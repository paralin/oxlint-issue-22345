# oxlint type-aware extended tsconfig alias repro

Minimal repro for `oxlint-tsgolint@0.22.1` reporting
`typescript/no-unsafe-*` on path-aliased imports that TypeScript/tsgo accepts.

The important shape is:

- `tsconfig.json` declares `compilerOptions.paths` and includes `src/**/*`.
- `tsconfig.extended.json` extends `tsconfig.json` and additionally includes
  `plugin/**/*`.
- `src/alias.ts` uses the alias and is included by the base config.
- `plugin/alias.ts` uses the same alias but is included only by the extending
  config.
- `plugin/relative.ts` is the same code as `plugin/alias.ts`, but uses relative
  imports.

Run:

```sh
bun i
bun run typecheck
bun run lint:alias:base-owned
bun run lint:relative
bun run lint:alias
```

Expected:

- `typecheck` passes with `tsgo --noEmit -p tsconfig.extended.json`.
- `lint:alias:base-owned` passes for the base-owned aliased file.
- `lint:relative` passes for the extended-config file using relative imports.
- `lint:alias` should pass, but currently reports imported alias symbols as
  `error` typed values and emits unsafe-call/member-access/assignment errors.
