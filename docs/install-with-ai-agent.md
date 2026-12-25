# Install with an AI agent

Prompts to paste into a coding agent. Each one makes the agent preview before it writes, keep the files you own and stop when something does not match.

- [Package components and patterns](#package-components-and-patterns)
- [Blocks](#blocks)
- [A theme](#a-theme)
- [Why the prompts are written this way](#why-the-prompts-are-written-this-way)

See [CLI](./cli.md) for every option and [Consumers](./consumers.md) for the block names.

## Package components and patterns

The ui components and the patterns come from the npm package `@tc96/ui`; the CLI does not install them. Replace the item names.

````text
Use the tc96 pattern `Collection` and the component `Button` in this project.

1. Add the package to the app or workspace package that uses them:
   bun add @tc96/ui
   Use the package manager the repo already uses. `react`, `react-dom` and `@base-ui/react` are peer dependencies: confirm they are installed.
2. Import from the package, never from a copy: `import { Button, Collection } from '@tc96/ui/web'`, or from a subpath (`@tc96/ui/web/primitives/button`, `@tc96/ui/web/patterns/collection`).
3. If the app stylesheet does not import the package CSS yet, add it and show me the change. With Tailwind v4: `@import "@tc96/ui/web/theme.css";` and `@import "@tc96/ui/tokens.css";` after `@import "tailwindcss";`. Without Tailwind: `import '@tc96/ui/web/styles.css'`.
4. Do not run `tc96 add collection` or `tc96 add button`: the CLI refuses them. Do not copy or edit package files; wrap the component in my app when it needs a change.
5. If the repo has older copies of these components from `tc96 add`, stop and point me to docs/migrate-to-package.md.
6. Run the typecheck and lint scripts of the workspace that changed, and report what was added and any errors.
````

## Blocks

Replace the block name and the route.

````text
Install the tc96 block `login-1` in this project and mount it on the `/login` route.

1. Find the root `components.json`. If it is missing and the repo has `packages/utils` (`@tc96/utils`), run `npx @tc96/cli init` and show me what it wrote. Check that the `blocks` alias resolves, through the exports of the workspace package that owns it or through the root `tsconfig.json` `paths`. If it does not, show me the change and wait for my approval.
2. Preview first:
   npx @tc96/cli add login-1 --dry-run
   If it says the name was replaced, show me the new names and wait. If it lists files that already exist or a destination I did not expect, stop and ask me. If it stops with "do not type-check against your components", report the diagnostics and wait; do not add `--force`.
3. Install:
   npx @tc96/cli add login-1 --yes
   Never pass `--overwrite`.
4. Import the block from its own folder (`import { Login1 } from '@tc96/blocks/auth/login/login-1'`). The CLI rewrites the block's ui and patterns imports to `@tc96/ui/web` and adds `@tc96/ui` to the package that holds the blocks; run the package manager's install if it did not.
5. The block is controlled. Pass the data and state through its props and handle its callbacks in my app; do not add fetching, persistence or a session inside the block. Read its props type before wiring it.
6. A block is mine to edit, in this order: its props (the texts are in `labels`), then its definition or schema file, and the component only when neither covers the change.
7. If the block is a flow editor (`flow-1` or `flow-2`), add `@import '@xyflow/react/dist/base.css';` to my global CSS once.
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
- **The assembly prompt before mounting a block.** `tc96 add <block> --prompt` prints what the block mounts and which props carry your logic.
