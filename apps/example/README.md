# Example consumer

A project as tc96 expects to find it, used by the consumer tests. It depends on `@tc96/ui` (`workspace:*` in the repo, the packed tarball of `dist/ui` in the tests). It is never installed into in place: `test:consumer:registry` and `test:consumer:ssr` copy it to a temporary folder and then:

1. install the packed `@tc96/ui` in the copy;
2. install the packed `@tc96/cli` CLI and run its `tc96 add`.

The tests no longer copy COSS sources into the consumer.

What it proves:

- aliases come from `components.json`: `ui`, `components` and `patterns` point at `@tc96/ui/web`, `helpers` is `@acme/core/helpers` and `blocks` is `@acme/blocks`, resolved through the tsconfig `paths`;
- the CLI refuses a pattern and a ui item (`tc96 add checklist`, `tc96 add button`) with exit code 1 and writes nothing;
- a block installs with its ui and patterns imports rewritten to `@tc96/ui/web`, and compiles with `tsc --noEmit` against the packed `@tc96/ui`;
- server rendering renders a pattern imported from `@tc96/ui/web`;
- nothing is written to the consumer for the ui and patterns layers.

`src/ssr.tsx` imports from `@tc96/ui/web`, which resolves in the workspace through `packages/ui/package.json` `exports`; the directory stays outside the root typecheck.
