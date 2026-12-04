# Install with an AI agent

Prompts to paste into a coding agent. Each one makes the agent preview before it writes, keep the files you own and stop when something does not match.

- [Patterns](#patterns)
- [Blocks](#blocks)
- [A theme](#a-theme)
- [Why the prompts are written this way](#why-the-prompts-are-written-this-way)

See [CLI](./cli.md) for every option and [Consumers](./consumers.md) for the item names.

## Patterns

Replace the pattern names.

````text
Install the tc96 patterns `collection` and `properties` in this project.

1. Find the root `components.json`. If it is missing and the repo has `packages/ui` (`@tc96/ui`) and `packages/utils` (`@tc96/utils`), run `npx @tc96/cli init` and show me what it wrote. Otherwise stop and ask me; do not run `shadcn init --force`, which rewrites it.
2. Check that each alias in `components.json` resolves, through the exports of the workspace package that owns it or through the root `tsconfig.json` `paths`. If something is missing, show me the change and wait for my approval before editing.
3. Preview first, from any directory inside the repo (the CLI searches upward for `components.json`; use `--cwd` to override):
   npx @tc96/cli add collection properties --dry-run
   Read the output. If it lists files that already exist or a destination I did not expect, such as a legacy folder with the same name, stop and ask me. If it stops with "do not type-check against your components", report the diagnostics and wait; do not add `--force`.
4. Install:
   npx @tc96/cli add collection properties --yes
   `--yes` keeps every file I own that differs. Never pass `--overwrite`. If the repo blocks npx, use `bunx` or `pnpm dlx`.
5. Read the `ASSEMBLY.md` in each installed pattern folder before mounting it: it says which part goes inside which and shows a working reference.
6. Do not edit the `ui` components. Import from the `patterns` alias (`import { CollectionLayoutOutlet } from '@tc96/ui/patterns'`).
7. Run the typecheck and lint scripts of the workspace that received the files, and report what was installed, where, and any errors.
````

## Blocks

Replace the block name and the route.

````text
Install the tc96 block `login-1` in this project and mount it on the `/login` route.

1. Find the root `components.json` and check that the `blocks` alias resolves, through the exports of the workspace package that owns it or through the root `tsconfig.json` `paths`. If it does not, show me the change and wait for my approval.
2. Preview first:
   npx @tc96/cli add login-1 --dry-run
   If it lists files that already exist or a destination I did not expect, stop and ask me. If it stops with "do not type-check against your components", report the diagnostics and wait; do not add `--force`.
3. Install:
   npx @tc96/cli add login-1 --yes
   Never pass `--overwrite`.
4. Import the block from its own folder (`import { Login1 } from '@tc96/ui/blocks/auth/login-1'`).
5. The block is controlled. Pass the data and state through its props and handle its callbacks in my app; do not add fetching, persistence or a session inside the block. Read its props type before wiring it.
6. A block is mine to edit: change its texts through `labels` first, and edit the file only when a prop does not cover the change.
7. If the block is a flow editor (`flow-1` to `flow-4`), add `@import '@xyflow/react/dist/base.css';` to my global CSS once.
8. Run the typecheck and lint scripts of the workspace that received the files, and report what was installed, where, and any errors.
````

## A theme

Replace the theme name.

````text
Install the tc96 theme `claude` in this project.

1. Run `npx @tc96/cli --help` and confirm `claude` is in the list of themes.
2. Preview first:
   npx @tc96/cli add --theme claude --dry-run
   Show me the list of CSS changes and wait for my approval. A project has one theme, so installing this one replaces the theme I have.
3. After I approve:
   npx @tc96/cli add --theme claude --yes
4. Do not edit the generated theme file or move its import. Report the files that changed.
````

## Why the prompts are written this way

- **Preview first.** `--dry-run` writes nothing and runs the same type check as the install, so problems show up before any file changes.
- **`--yes`, never `--overwrite`.** An agent has no interactive terminal, and without a flag the CLI stops when a file of yours differs. `--yes` keeps yours; `--overwrite` would replace your customizations.
- **No `--force`.** A failed type check means the items do not fit your components. The fix is a decision of yours, not the agent's.
- **`ASSEMBLY.md` before mounting.** It is the guide the CLI writes for agents: the parts of a pattern, their nesting and a reference that works.
