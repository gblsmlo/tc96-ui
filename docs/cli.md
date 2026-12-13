# CLI

`@tc96/cli` installs the tc96 ui components, patterns, blocks and themes as source into your monorepo. The command is `tc96`.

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

`tc96 --help` lists every pattern, block and theme of the version you run.

### init

Prepares a monorepo with the tc96-mono layout, once, at its root.

```bash
npx @tc96/cli init
```

It writes `components.json` for `@tc96/core`, `@tc96/primitives`, `@tc96/patterns` and `@tc96/blocks`, creates any of those packages that are missing, and adds the exports each `package.json` lacks. It keeps a `components.json` that already exists.

### add

Installs one or more patterns and blocks, with the ui components and npm dependencies they need.

```bash
npx @tc96/cli add collection properties
npx @tc96/cli add login-1 app-shell-collapsible-sidebar
```

Preview before writing:

```bash
npx @tc96/cli add record-dialog --dry-run
```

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
| `--force` | `add` | Installs even when the items do not type-check against your components |
| `--theme <name>` | `add` | Installs a theme |
| `-h`, `--help` | all | Shows the usage and the lists of patterns, blocks and themes |

## What the CLI does to your repository

- **Files.** A file that does not exist is created and an identical one is left alone. For a file of yours that differs, an interactive terminal asks file by file; outside a terminal the CLI stops and asks for `--yes` (keep yours) or `--overwrite` (replace).
- **Components.** Missing `ui` components are installed from the CLI's own package, which carries the whole registry. It makes no request to an external registry. A component you already have is reused, customizations included.
- **Aliases.** Imports are rewritten to the aliases in your root `components.json`. Each alias resolves through the root `tsconfig` `paths` or through the `exports` of the workspace package that owns it. A destination outside the workspace is refused before anything is written.
- **Dependencies.** The npm packages an item needs are added to the workspace package that holds the `patterns` path (`packages/patterns/package.json` in the default layout), with the package manager your repository already uses: bun, pnpm, yarn or npm.
- **Type check.** Before copying, the CLI type-checks the items against your `ui` components. If they do not fit, it prints the diagnostics and exits with code 1, in a `--dry-run` too. Fix them, or pass `--force`.
- **Assembly guide.** Every installed pattern receives an `ASSEMBLY.md` in its folder: which part goes inside which, and a working reference.
- **Theme tokens.** Installing a pattern or a block never writes to your CSS. Only `add --theme` does, and it asks first.

## Themes

47 theme presets, each with colors for light and dark, typography, radius and shadows. The tc96 theme is `twincan`. `tc96 --help` lists the names.

```bash
npx @tc96/cli add --theme claude
```

The command:

1. writes `themes/claude.css` next to the stylesheet that `components.json` names in `tailwind.css`;
2. imports it in that stylesheet after `tailwindcss`, together with the preset's web fonts;
3. asks before changing your CSS. `--yes` skips the question and `--dry-run` only lists the changes.

A project has one theme: installing another replaces it.

## Updating

There is no package to update. Compare what you installed with the current version and apply what you want by hand:

```bash
npx @tc96/cli add collection --diff
```
