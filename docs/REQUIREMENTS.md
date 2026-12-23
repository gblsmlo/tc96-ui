# Requirements

Status: accepted · Applies to: monorepo

The versions and compiler options this project runs on. Change a row only
through a decision record in [decisions/](decisions/).

Every version below is pinned exactly in the root `devDependencies`. The repo
has no root catalog and no `.bun-version`: Bun is pinned by `packageManager`
in the root `package.json` and by `bun-version` in `.github/workflows/`. Two
exceptions: `apps/storybook` pins Storybook, Vitest and Playwright with caret
ranges in its own `package.json`, and each template app pins its own libraries
exactly (§ Template apps).

## Core

The runtime and the language every workspace runs on.

| Tool | Version | Pinned in | Why this floor |
|---|---|---|---|
| Bun | 1.5.0 | `packageManager` in `package.json`, `bun-version` in `.github/workflows/*.yml` | [stack/typescript/bun.md](stack/typescript/bun.md) § 3 |
| Node | 26.11.1 | `mise.toml`, `.node-version` | the local Node of the repo |
| Node (engines) | >=22.12 | `engines.node` in `package.json` | the lowest Node a consumer or a script may use |
| TypeScript | 6.0.3 | root `devDependencies` | — |
| `@types/bun` | 1.3.14 | root `devDependencies` | Bun is 1.5.0; the types are not at the same version |
| `@types/node` | 24.3.0 | root `devDependencies` | Node types for `scripts/` and the build |
| `@types/react` | 19.1.11 | root `devDependencies` | matches React 19.1.1 |
| `@types/react-dom` | 19.1.7 | root `devDependencies` | matches React 19.1.1 |

CI runs Node 24 (`node-version` in `.github/workflows/*.yml` and `.nvmrc`).
Local runs use Node 26.11.1.

## Compiler options

`tsconfig.base.json` sets these; every workspace `tsconfig.json` extends it.

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "skipLibCheck": true,
    "allowImportingTsExtensions": true,
    "types": ["bun", "node"],
    "noEmit": true
  }
}
```

| Option | Why |
|---|---|
| `"strict": true` | every stack guide |
| `"moduleResolution": "Bundler"`, `"noEmit": true` | [stack/typescript/bun.md](stack/typescript/bun.md) § 4 |
| `"types": ["bun", "node"]` | `scripts/` run on Bun and read Node types |
| `"jsx": "react-jsx"`, `"target": "ES2023"` | React 19 components |
| `"allowImportingTsExtensions": true` | the source imports `.ts` files directly |

The repo does not set `exactOptionalPropertyTypes`. It sets `"types"` to
`["bun", "node"]`, not `["bun"]`, and sets no `"lib"`.

## Tooling

What checks and gates the code; how each runs is in
[foundations/tooling.md](foundations/tooling.md).

| Tool | Version | Pinned in | Guide |
|---|---|---|---|
| Bun fmt and Bun lint | 1.5.0 (Bun) | `[fmt]` and `[lint]` in `bunfig.toml`: width 80, no semicolons, single quotes, trailing commas | [stack/lint-enforcement.md](stack/lint-enforcement.md) |
| Lefthook | 2.3.2 | root `devDependencies` | [stack/typescript/lefthook.md](stack/typescript/lefthook.md) |
| `@tc96/ci-kit` | 0.5.0 | root `devDependencies`, a GitHub commit (`github:gblsmlo/tc96-ci-kit#50a60c1`) | — |
| `@changesets/cli` | 3.2.0 | root `devDependencies` | — |
| tsdown | 0.23.11 | root `devDependencies` | — |
| esbuild | 0.25.10 | root `devDependencies` | — |
| Storybook | ^11.0.1 | `apps/storybook/package.json` | — |
| Vitest | ^4.1.10 | `apps/storybook/package.json` | — |
| jsdom | 26.1.0 | root `devDependencies` | — |
| `@testing-library/react` | 16.3.0 | root `devDependencies` | — |

`lefthook.yml` extends the hooks of `@tc96/ci-kit`; they call `ci:staged`,
`ci:static` and `ci:affected` from `package.json`.

## Stack

The libraries the code is written with. A row here means the library is in
use; its guide says when to reach for it. `es-toolkit`, `ts-pattern` and
`type-fest` are not dependencies of this repo.

| Library | Version | Kind of dependency | Guide |
|---|---|---|---|
| react | 19.1.1 | root `devDependencies`; peer of `@tc96/ui` | [stack/react/react-feature-folder.md](stack/react/react-feature-folder.md) |
| react-dom | 19.1.1 | root `devDependencies`; peer of `@tc96/ui` | — |
| react-is | 19.1.1 | root `devDependencies` | — |
| `@base-ui/react` | 1.8.0 | root `devDependencies`; peer of `@tc96/ui` | — |
| `@daypicker/react` | 10.0.2 | root `devDependencies` | — |
| react-phone-number-input | 3.4.18 | root `devDependencies` | — |
| tailwindcss | 4.3.3 | root `devDependencies` | — |
| `@tailwindcss/cli` | 4.3.3 | root `devDependencies` | — |
| tailwind-merge | 3.6.0 | root `devDependencies` | — |
| class-variance-authority | 0.7.1 | root `devDependencies` | — |
| clsx | 2.1.1 | root `devDependencies` | — |
| `@tanstack/react-table` | 9.2.4 | root `devDependencies` | — |
| `@tanstack/react-virtual` | 3.14.2 | root `devDependencies` | — |
| `@dnd-kit/abstract` | 0.5.0 | root `devDependencies` | — |
| `@dnd-kit/collision` | 0.5.0 | root `devDependencies` | — |
| `@dnd-kit/dom` | 0.5.0 | root `devDependencies` | — |
| `@dnd-kit/helpers` | 0.5.0 | root `devDependencies` | — |
| `@dnd-kit/react` | 0.5.0 | root `devDependencies` | — |
| platejs | 53.3.14 | root `devDependencies` | — |
| `@platejs/basic-nodes` | 53.0.0 | root `devDependencies` | — |
| `@platejs/combobox` | 53.0.0 | root `devDependencies` | — |
| `@platejs/list-classic` | 53.0.0 | root `devDependencies` | — |
| `@platejs/slash-command` | 53.0.0 | root `devDependencies` | — |
| recharts | 3.10.1 | root `devDependencies` | — |
| `@xyflow/react` | 12.12.0 | root `devDependencies` | — |
| d3-hierarchy | 3.1.2 | root `devDependencies` | — |
| `@types/d3-hierarchy` | 3.1.7 | root `devDependencies` | — |
| `@phosphor-icons/react` | 2.1.10 | root `devDependencies` | — |
| `@thesvg/icons` | 3.4.1 | root `devDependencies`; peer of `@tc96/ui` | — |
| zod | 4.4.3 | root `devDependencies` | — |

## Template apps

The libraries only `apps/<domain>-<template>` uses, pinned in the manifest of
each app ([decision 0004](decisions/0004-tanstack-router-in-template-apps.md)).
No package depends on them.

| Library | Version | Guide |
|---|---|---|
| `@tanstack/react-router` | 1.171.0 | [stack/typescript/tanstack-router.md](stack/typescript/tanstack-router.md) |
| `@tanstack/router-plugin` | 1.170.1 | [stack/typescript/tanstack-router.md](stack/typescript/tanstack-router.md) |
| `@tanstack/react-query` | 5.108.4 | — |
| msw | 3.0.7 | — |
| axe-core | 4.13.0 | — |
| vitest, `@vitest/browser-playwright` | 4.1.11 | — |

## Consumers

`@tc96/ui` is published to npm. `packages/ui/package.json` declares no
`peerDependencies`; `scripts/build-ui.ts` writes them into `dist/ui/package.json`
from the bundled workspace packages, which pin them exactly.

| Peer | Range | Required |
|---|---|---|
| react | 19.1.1 | yes |
| react-dom | 19.1.1 | yes |
| `@base-ui/react` | 1.8.0 | yes |
| `@thesvg/icons` | 3.4.1 | only when the built code imports it |
| react-native | >=0.81 | no, optional |

A consumer needs React 19.1.1 exactly, not a range.

## Rule

Changing a version in this file is a decision record in
[decisions/](decisions/).
