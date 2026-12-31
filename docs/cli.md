# CLI

`@tc96/cli` installs the tc96 blocks and themes as source into your monorepo. The command is `tc96`. The ui components and the patterns are not installed by the CLI: they are the npm package `@tc96/ui` (`bun add @tc96/ui`). Coming from copies installed by an older version? See [Migrate to the package](./migrate-to-package.md).

The examples use `npx`. If the repository blocks it, `bunx @tc96/cli ...` and `pnpm dlx @tc96/cli ...` work the same way. The CLI needs Node 22 or newer; Bun is not required.

- [Commands](#commands)
- [Options](#options)
- [What the CLI does to your repository](#what-the-cli-does-to-your-repository)
- [Themes](#themes)
- [Updating](#updating)

For the layout the CLI expects and the full list of items, see [Consumers](./consumers.md).

## Commands

```text
tc96 init [options]
tc96 add [options] [items...]
tc96 add --theme <name> [options] [items...]
```

`tc96 --help` lists every block and theme of the version you run.

### init

Prepares a monorepo with the tc96-mono layout, once, at its root.

```bash
npx @tc96/cli init
```

It writes `components.json` with `ui`, `components` and `patterns` pointing at `@tc96/ui/web`, `utils` at `@tc96/utils`, `helpers` at `@tc96/core/helpers` and `blocks` at `@tc96/blocks`. It creates `packages/core` (`@tc96/core`) and `packages/blocks` (`@tc96/blocks`) when they are missing and adds the exports each `package.json` lacks. `packages/utils` (`@tc96/utils`, exporting `cn`) must already exist. It prints a hint to run `bun add @tc96/ui`. It keeps a `components.json` that already exists.

### add

Installs one or more blocks, with the helpers and npm dependencies they need.

```bash
npx @tc96/cli add login-1 jobs-1
```

Preview before writing:

```bash
npx @tc96/cli add login-1 --dry-run
```

A pattern or a ui component is refused with exit code 1, and nothing is written:

```text
checklist is a pattern published in @tc96/ui; tc96 add installs only blocks and themes.
Add the package: bun add @tc96/ui
Then import it: import { Checklist } from '@tc96/ui/web' (or from '@tc96/ui/web/patterns/checklist').
```

For a ui item the message reads `button is a ui component published in @tc96/ui; ...` and suggests `import { Button } from '@tc96/ui/web' (or from '@tc96/ui/web/primitives/button')`.

A block that left the catalog under its old name is refused too, with the names that took its place:

```text
support was replaced by support-1, support-2. Install with: tc96 add <name>
```

Every old name is in [Block names that changed](./migrate-to-package.md#10-block-names-that-changed).

### add --theme

Installs one theme preset as the only theme of the project, alone or together with items. See [Themes](#themes).

```bash
npx @tc96/cli add --theme claude
```

## Options

| Option | Command | Effect |
| --- | --- | --- |
| `--cwd <path>` | all | Working directory. Without it, the CLI searches upward for `components.json` |
| `--dry-run` | `add` | Lists what would change and writes nothing |
| `--view` | `add` | Prints the new files and writes nothing |
| `--diff` | `add` | Prints the changes to files you already have and writes nothing |
| `--yes` | `add` | Keeps your files that differ, without asking. With `--theme`, changes your CSS without asking |
| `--overwrite` | `add` | Replaces your files that differ, without asking. Cannot be combined with `--yes` |
| `--force` | `add` | Installs even when the blocks do not type-check |
| `--prompt` | `add` | Prints the assembly prompt of a block and writes nothing |
| `--theme <name>` | `add` | Installs a theme |
| `-h`, `--help` | all | Shows the usage and the lists of blocks and themes |

## What the CLI does to your repository

- **Files.** A file that does not exist is created and an identical one is left alone. For a file of yours that differs, an interactive terminal asks file by file; outside a terminal the CLI stops and asks for `--yes` (keep yours) or `--overwrite` (replace).
- **Imports.** In a block, every import of the ui and patterns layers is rewritten to named imports from `@tc96/ui/web`. The ui components and the patterns are not copied, and no patterns barrel (`patterns/index.ts`) or `ASSEMBLY.md` is written. Helpers (`@tc96/core/helpers/*`, `property-tone`, `vocabulary`, `composer-query`) and `cn` from `@tc96/utils` are still imported by blocks: the CLI copies the helper files a block imports into the `helpers` path.
- **Index of the blocks.** Summary and the four kinds of record (`records/record-dialog`, `records/record-group`, `records/record-preview` and `records/record-single`) have an index: the CLI writes its `index.ts` with the blocks you have installed and rewrites it on every `add`, so `import { LegalSummary1 } from '@tc96/blocks/summary'` and `import { RecordDialogFinance8 } from '@tc96/blocks/records/record-dialog'` work. An index you wrote yourself is kept, and the CLI prints the lines it needs. If you delete a block by hand, remove its line.
- **Aliases.** The block and helper imports use the aliases in your root `components.json`. Each alias resolves through the root `tsconfig` `paths` or through the `exports` of the workspace package that owns it. A destination outside the workspace is refused before anything is written. It makes no request to an external registry: the CLI's own package carries the registry.
- **Dependencies.** `@tc96/ui` is added, at the version of the CLI you run, to the dependencies of the workspace package that holds the `blocks` path (`packages/blocks/package.json` in the default layout), unless that package already has a compatible version (the same minor below 1.0) or declares it through `workspace:` or `catalog:`. Any other version is replaced by it. The npm packages a block needs go to the same package, with the package manager your repository already uses: bun, pnpm, yarn or npm.
- **Type check.** Before copying, the CLI type-checks the blocks. If they do not fit, it prints the diagnostics and exits with code 1, in a `--dry-run` too. Fix them, or pass `--force`.
- **Theme tokens.** Installing a block never writes to your CSS. Only `add --theme` does, and it asks first.

## Texts of an installed block

A block is copied in English, and no language file is copied with it. Its Portuguese comes from the package, under the category of the block:

```tsx
import { approval1Labels } from '@tc96/ui/locales/pt-BR/blocks/application'

<Approval1 labels={approval1Labels} />
```

The full list is in [The texts of the blocks](migrate-to-package.md#the-texts-of-the-blocks).

## Themes

53 theme presets, each with colors for light and dark, typography, radius and shadows. The tc96 theme is `twincan`. `tc96 --help` lists the names.

```bash
npx @tc96/cli add --theme claude
```

The command:

1. writes `themes/claude.css` next to the stylesheet that `components.json` names in `tailwind.css`;
2. imports it in that stylesheet after `tailwindcss`, together with the preset's web fonts;
3. asks before changing your CSS. `--yes` skips the question and `--dry-run` only lists the changes.

A project has one theme: installing another replaces it.

## Updating

- ui components and patterns: bump the `@tc96/ui` version.
- Blocks: there is no package to update. Compare what you installed with the current version and apply what you want by hand:

```bash
npx @tc96/cli add login-1 --diff
```

The diff shows the block's imports already rewritten to `@tc96/ui/web`.
