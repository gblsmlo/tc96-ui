<div align="center">

# @tc96/ui

UI components and React patterns as an npm package, page blocks and themes installed as source by the `tc96` CLI, all without business rules

[![npm version](https://img.shields.io/npm/v/@tc96/cli?style=flat&colorA=18181B&colorB=0EA5E9)](https://www.npmjs.com/package/@tc96/cli)
[![npm downloads](https://img.shields.io/npm/dm/@tc96/cli?style=flat&colorA=18181B&colorB=0EA5E9)](https://www.npmjs.com/package/@tc96/cli)
[![License](https://img.shields.io/npm/l/@tc96/cli?style=flat&colorA=18181B&colorB=0EA5E9)](https://github.com/gblsmlo/tc96-ui/blob/main/LICENSE)

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white&labelColor=18181B)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat&logo=typescript&logoColor=white&labelColor=18181B)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white&labelColor=18181B)
![Base UI](https://img.shields.io/badge/Base_UI-1-FFFFFF?style=flat&labelColor=18181B)
![Storybook](https://img.shields.io/badge/Storybook-10-FF4785?style=flat&logo=storybook&logoColor=white&labelColor=18181B)
![Bun](https://img.shields.io/badge/Bun-workspaces-FBF0DF?style=flat&logo=bun&logoColor=white&labelColor=18181B)

</div>

<img width="1483" height="613" alt="tc96-ui" src="https://github.com/user-attachments/assets/4dc3c7f7-86c6-4e26-81fb-6655f4f75254" />

## What it is

tc96 ui is a catalog of interface code for product applications: tables, kanban boards, record dialogs, settings screens, sign in pages, dashboards. The ui components and the patterns are an npm package, `@tc96/ui`. The blocks and the themes are installed as source by the `tc96` CLI, and from then on that code is yours to read and change.

The catalog has four layers, and each one only uses the ones below it:

| Layer | What it is | How you use it |
| --- | --- | --- |
| **ui** | Single components built on [Base UI](https://base-ui.com), from [COSS](https://coss.com/ui): `Button`, `Menu`, `Dialog`, `Sidebar`, plus `Text` and `IconFrame` | `bun add @tc96/ui`, then import and configure by props |
| **patterns** | Two or more components joined behind one API that serves more than one case: `collection`, `record-dialog`, `properties` | `bun add @tc96/ui`, then import and configure by props |
| **blocks** | A part of a page, or a whole page, with realistic content: a task list, a login page, a finance table | Installed with `tc96 add`, then edited |

## Why

- **A package for the base, source for the page.** ui components and patterns come from `@tc96/ui` and are updated with a version bump. Blocks and themes are copied into your repository, so you own and edit them.
- **No business rules.** Every piece is controlled: your app passes prepared data and handles the events. Nothing fetches, filters, sorts, persists or keeps a session.
- **No theme imposed.** `@tc96/ui` ships default tokens you can replace, and blocks ship no CSS, only layout classes. A theme is a separate, optional install.
- **Checked before it writes.** The CLI type-checks a block against the package and your own helpers, and stops when they do not fit.
- **Ready for coding agents.** `tc96 add <block> --prompt` prints an assembly prompt that says what the block mounts and which props carry your logic.

## Documentation

| Guide | What it covers |
| --- | --- |
| [CLI](https://github.com/gblsmlo/tc96-ui/blob/main/docs/cli.md) | Every command and option, what the CLI changes in your repository, themes and updating |
| [Consumers](https://github.com/gblsmlo/tc96-ui/blob/main/docs/consumers.md) | The layout your monorepo needs, `components.json`, installing elsewhere, and the full list of blocks |
| [Migrate to the package](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md) | For a repository with ui components or patterns copied by an older `tc96 add`: swap the imports and delete the copies |
| [Install with an AI agent](https://github.com/gblsmlo/tc96-ui/blob/main/docs/install-with-ai-agent.md) | Prompts to paste into a coding agent, for the package, blocks and themes |

## Requirements

- React 19, TypeScript and Tailwind CSS 4
- `@tc96/ui` and its peers `react`, `react-dom` and `@base-ui/react`
- To install blocks: a monorepo with a `components.json` at its root. The default is the tc96-mono layout: `packages/core` as `@tc96/core`, `packages/blocks` as `@tc96/blocks` and `packages/utils` as `@tc96/utils`
- Node 22 or newer to run the CLI. Bun is not required

## Quick start

**1. Add the package.**

```bash
bun add @tc96/ui
```

Bun and npm 7 or newer install the peer dependencies too. In the app stylesheet, with Tailwind v4:

```css
@import "tailwindcss";
@import "@tc96/ui/web/theme.css";
@import "@tc96/ui/tokens.css";
```

Without Tailwind, `import '@tc96/ui/web/styles.css'`.

**2. Import what you need.**

```tsx
import { Button, CollectionLayoutOutlet, TextProperty } from '@tc96/ui/web'
```

Each item also has its own entry, such as `@tc96/ui/web/primitives/button` or `@tc96/ui/web/patterns/collection`.

**3. To use blocks, prepare the repository once, at its root.**

```bash
npx @tc96/cli init
```

`init` writes `components.json` with `ui`, `components` and `patterns` pointing at `@tc96/ui/web`, and creates `packages/core` and `packages/blocks`. It keeps a `components.json` that already exists.

**4. Preview, then install a block.**

```bash
npx @tc96/cli add login-1 --dry-run
npx @tc96/cli add login-1
```

The CLI rewrites the block's imports of the ui and patterns layers to `@tc96/ui/web` and adds `@tc96/ui` to the dependencies of the package that holds your blocks.

If the repository blocks `npx`, use `bunx @tc96/cli ...` or `pnpm dlx @tc96/cli ...`. The [CLI guide](https://github.com/gblsmlo/tc96-ui/blob/main/docs/cli.md) has every option. `tc96 add` refuses a pattern or a ui component and prints how to import it from the package.

## Catalog

`npx @tc96/cli --help` lists every block and theme of the version you run. The [Consumers guide](https://github.com/gblsmlo/tc96-ui/blob/main/docs/consumers.md) describes each block.

| Layer | Count | Where it comes from | Examples |
| --- | --- | --- | --- |
| Patterns | 23 | `@tc96/ui` | `collection`, `properties`, `editable`, `record-dialog`, `record-preview`, `rich-text-editor`, `wizard`, `widgets` |
| ui components | 74 | `@tc96/ui` | `Button`, `Dialog`, `Menu`, `Sidebar`, `Text`, `IconFrame` |
| Blocks | 222 | `tc96 add` | 22 auth pages, 37 settings screens, dashboards, 46 widgets, record pages, dialogs and previews, flow editors, and data blocks for 13 domains, one per kind of record (`crm-1`, `finance-1`, `legal-1`) |
| Blocks | 233 | `tc96 add` | 22 auth pages, 42 settings screens, dashboards, 46 widgets, record pages, dialogs and previews, flow editors, and data blocks for 15 domains, one per kind of record (`crm-1`, `finance-1`, `legal-1`) |
| Blocks | 260 | `tc96 add` | 22 auth pages, 48 settings screens, dashboards, summaries, 53 widgets, record pages, dialogs and previews, flow editors, and data blocks for 15 domains, one per kind of record (`crm-1`, `finance-1`, `legal-1`) |
| Blocks | 256 | `tc96 add` | 22 auth pages, 48 settings screens, dashboards, stats, 53 widgets, record pages, dialogs and previews, flow editors, and data blocks for 15 domains, one per kind of record (`crm-1`, `finance-1`, `legal-1`) |
| Themes | 54 | `tc96 add --theme` | `twincan` (the tc96 theme), `finple`, `lemind`, `claude`, `vercel`, `supabase`, `catppuccin` |

A block is imported from its own folder:

```bash
npx @tc96/cli add login-1
```

```tsx
import { Login1 } from '@tc96/blocks/auth/login/login-1'
```

A theme is a separate install, and a project has one:

```bash
npx @tc96/cli add --theme claude
```

## Updating

- ui components and patterns: bump the `@tc96/ui` version.
- Blocks: there is no package to update. Compare what you installed with the current version and apply what you want:

```bash
npx @tc96/cli add login-1 --diff
```

Coming from copies installed by an older `tc96 add`? See [Migrate to the package](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md).

## Development

Everything from here on is about working in this repository. The copy of this file published to npm ends above this heading.

### Setup

You need [Bun](https://bun.sh) 1.5.0 (the version in `packageManager`) and Node 22.12 or newer; `mise.toml` and `.node-version` pin the Node the maintainers use.

```bash
git clone https://github.com/gblsmlo/tc96-ui.git
cd tc96-ui
bun install
bun run storybook
```

Storybook opens on `http://localhost:6006`. It is the workbench and the documentation: every component, pattern and block has its stories there, and the interface tests are the stories' `play` functions.

### Project structure

```text
packages/
  core/        @tc96/core, React-free functions, vocabulary and prop contracts
  primitives/  @tc96/primitives, the ui components (listed in ui.manifest.json), hooks and lib
  patterns/    @tc96/patterns, one folder each, some grouped in families
  blocks/      @tc96/blocks, as <category>/<group>/<block>
  ui/          @tc96/ui, the published design system: tokens, core and web entries
  utils/       @tc96/utils, exports cn
  tokens/      @tc96/tokens, the token names and their Tailwind mapping
  themes/      @tc96/themes, the theme presets as data and the CSS built from them
  registry/    the registry build and the CLI published as @tc96/cli
apps/
  storybook/   stories and interaction tests of the components, patterns and blocks
  example/     an example consumer, used by the install tests; owns the stylesheet
  docs/        documentation site
docs/          architecture, accessibility and the public API baseline
scripts/       the checks, the scoped test runner and the consumer tests
.specs/        specs and architecture decision records (ADRs)
```

Two packages are published. `bun run build` writes `@tc96/cli` to `dist/cli` with the block and theme registry inside, so the CLI needs no hosting; `bun run ui:build` writes `@tc96/ui` to `dist/ui`.

### Architecture

Imports only go down:

```text
blocks  →  patterns  →  ui  →  utils          helpers: no React; any layer may import it
```

A pattern never imports a block, and a block never imports another block. Which layer new code belongs to is decided with the [layer decision map](docs/architecture/layer-decision-map.md).

Three rules shape every piece:

- **Controlled.** Data comes in through props and events go out through callbacks. No fetching, filtering, sorting or persistence inside a pattern or block.
- **No CSS, tokens or theme.** Only layout classes on top of the ui components. A pattern never restates the radius, border or shadow of a component, and never wraps one to change how it looks; the component is changed in `packages/primitives`.
- **One vocabulary.** Status and priority icons, tones and labels come from `@tc96/primitives/lib/vocabulary`, and every date a user sees is written by `@tc96/core/helpers/date`.

These rules are enforced by scripts, all part of `bun run check`:

| Command | Fails when |
| --- | --- |
| `bun run lint:ci` | an import goes up a layer or closes a cycle |
| `bun run ui-registry:check` | a ui component file and `ui.manifest.json` disagree |
| `bun run vocabulary:check` | a status, priority or property label, tone or icon is declared outside the vocabulary |
| `bun run dates:check` | a date is formatted outside `helpers/date` |
| `bun run domains:check` | a data domain declares its collection outside its React-free definition, its parts and definition disagree on an id, or its block mounts a layout instead of `Collection` or ignores a consumer's `definition` |
| `bun run blocks:check` | a block breaks a name, folder, story or import rule of `docs/foundations/blocks.md` without an exception, or an exception is no longer needed |
| `bun run public-api:check` | the exports differ from the recorded baseline |
| `bun run themes:check` | the generated preset CSS is stale |

Further reading, mostly in Portuguese:

- [Architecture and decisions](docs/architecture/tc96-ui.md)
- [Installation contract](docs/architecture/installation-contract.md), what the CLI promises a consumer
- [Accessibility and usability](docs/accessibility.md), the contrast rules and every measured ratio
- [ADRs](.specs/adr), one file per lasting decision
- [AGENTS.md](AGENTS.md), the full working guide, in English; each pattern has its own `AGENTS.md` next to its code

### Commands

```bash
bun run storybook             # Storybook dev server
bun run typecheck             # tsc on the packages
bun run lint:ci               # bun lint on the packages and scripts, with the layer rules
bun run storybook:typecheck   # tsc on the stories
bun run storybook:lint        # bun lint on the stories
bun run lint                  # lint:ci and storybook:lint
bun run format:check          # bun fmt --check
bun run test                  # bun tests: helpers, primitives, patterns, blocks, themes, registry
bun run test:scope <pattern>  # one pattern: format, lint, bun tests, checks and its stories' plays
bun run storybook:test        # every story's play in a browser, with axe
bun run build                 # the registry and the CLI, into dist/
bun run ui:build              # the @tc96/ui package, into dist/ui
bun run test:consumer:package # pack @tc96/ui, install it in an app outside the repo, typecheck and bundle
bun run ui:pack:check         # the @tc96/ui tarball holds only built files and every export
bun run themes:build          # regenerate the example presets CSS
bun run check                 # the full gate
bun run release:check         # the full gate plus consumer installs, SSR, benchmarks and pack
```

### Testing

- **Behavior a user sees** (clicks, menus, visibility, callbacks) is tested by a story `play`, in a real browser, and accessibility violations found by axe fail the run.
- **Code that renders nothing** (pure functions, `core.ts`, `lib/`) is tested with `bun test`, next to the file it covers.
- **The install itself** is tested end to end: `test:consumer:registry` and `test:consumer:ssr` pack the CLI and `@tc96/ui` and install into a copy of `apps/example`. Both need `bun run build` first.

While working on one pattern, run its scope instead of the whole suite:

```bash
bun run test:scope record-dialog
```

### Contributing

1. Look for an existing [issue](https://github.com/gblsmlo/tc96-ui/issues) or open one that describes the change.
2. Branch from `main` (`feat/...`, `fix/...`, `refactor/...`).
3. Read the `AGENTS.md` of the pattern or block group you are about to change; it lists the behavior that is intentional.
4. Follow the conventions: bun fmt formatting (2 spaces, single quotes, no semicolons), no inline comments in pattern or component code.
5. A new or changed export changes the public API baseline. Regenerate it with `bun scripts/verify-public-api.ts --record` and say so in the pull request.
6. Run `bun run check` before opening the pull request.
7. Use a [Conventional Commits](https://www.conventionalcommits.org) title (`feat(collection): ...`), fill the pull request template and close the issue with one `Closes #N` line per issue.

### Releases

`@tc96/ui` and `@tc96/cli` share one version, the one in `packages/ui/package.json`, and are released together ([ADR 0034](.specs/adr/0034-one-version.md)).

1. A change that reaches a consumer, in the package, a block, a theme or the CLI, adds a file in `.changeset/` for `@tc96/ui` (`bunx changeset`).
2. The release pull request runs `bun run ui:version`, which turns those files into the next version and `packages/ui/CHANGELOG.md`, and `bun install`, which updates the lockfile.
3. Merging it runs the `Publish` workflow: it tests both packages, publishes `@tc96/ui` and then `@tc96/cli` to npm with provenance, and creates the GitHub release `vX.Y.Z`.

### Credits

- [COSS](https://coss.com/ui) and [Base UI](https://base-ui.com), the origin of the ui components
- [tweakcn](https://github.com/jnsahaj/tweakcn) (Apache-2.0), the reference for the theme structure and the origin of 42 of the presets

## License

MIT. See [LICENSE](./LICENSE).
