# Consumers

A consumer is the repository that uses tc96 ui. The ui components and the patterns come from the npm package `@tc96/ui`; this page covers what the monorepo needs to receive blocks and themes as source, where each file lands and every block you can install.

- [Requirements](#requirements)
- [The package](#the-package)
- [Layout](#layout)
- [components.json](#componentsjson)
- [Installing elsewhere](#installing-elsewhere)
- [The contract of every piece](#the-contract-of-every-piece)
- [Blocks](#blocks)

For the commands and their options, see [CLI](./cli.md). If your repository has ui components or patterns copied by an older `tc96 add`, see [Migrate to the package](./migrate-to-package.md).

## Requirements

- React 19, TypeScript and Tailwind CSS 4
- `@tc96/ui` and its peers `react`, `react-dom` and `@base-ui/react`
- To install blocks: a monorepo with a `components.json` at its root
- Node 22 or newer to run the CLI

## The package

```bash
bun add @tc96/ui
```

Import the ui components and the patterns from the aggregate entry, or from one subpath per item:

```tsx
import { Button, CollectionLayoutOutlet, TextProperty } from '@tc96/ui/web'
import { Button } from '@tc96/ui/web/primitives/button'
import { Collection } from '@tc96/ui/web/patterns/collection'
```

With Tailwind v4, add to the app stylesheet:

```css
@import "tailwindcss";
@import "@tc96/ui/web/theme.css";
@import "@tc96/ui/tokens.css";
```

Without Tailwind, use `import '@tc96/ui/web/styles.css'`. The [`@tc96/ui` README](../packages/ui/README.md) lists every entry. `tc96 add collection` or `tc96 add button` is refused: the CLI installs only blocks and themes.

## Layout

The default is the tc96-mono layout: `@tc96/core` and `@tc96/blocks`, and `@tc96/utils` holds `cn`. Packages resolve through their `exports`, with no `tsconfig` `paths`. `tc96 init` creates `@tc96/core` and `@tc96/blocks` when they are missing and prepares the aliases; `packages/utils` must already exist.

```text
components.json        written by tc96 init
packages/
  core/                @tc96/core
    src/helpers/       React-free functions          @tc96/core/helpers/*
    src/property-tone.ts
    src/composer-query.ts
  blocks/              @tc96/blocks/<group>/[<entity>/]<block>
  utils/               @tc96/utils, exports cn
apps/
  web/                 routes and pages, imports @tc96/ui
```

Blocks import the ui components and patterns from `@tc96/ui/web`, and the helpers and `cn` from the packages above. Imports only go down: blocks → `@tc96/ui` → core → utils.

## components.json

```json
{
  "aliases": {
    "components": "@tc96/ui/web",
    "ui": "@tc96/ui/web",
    "utils": "@tc96/utils",
    "helpers": "@tc96/core/helpers",
    "patterns": "@tc96/ui/web",
    "blocks": "@tc96/blocks"
  }
}
```

`components.json` is the only configuration. `ui`, `components` and `patterns` name the package the blocks import from; `helpers` and `blocks` say where those files are installed. Editing an alias changes where its layer is installed.

## Installing elsewhere

To install helpers or blocks in another package or folder, change its alias. The alias must resolve in one of two ways:

- through the `exports` of the workspace package that owns it: `"./blocks/*": "./src/blocks/*.tsx"`
- through the root `tsconfig` `paths`: `"@acme/ui/blocks/*": ["./packages/blocks/src/*"]`

The `blocks` alias only needs to resolve when you install a block. When `helpers` or `blocks` is missing, the alias replaces the last segment of `ui`.

## The contract of every piece

- **Controlled.** Your app passes prepared data and handles the events. Nothing fetches, filters, sorts, persists or keeps a session.
- **No CSS, tokens or theme.** Only layout classes on top of the `@tc96/ui` components. A theme is a separate install (`tc96 add --theme`).
- **Your app chooses the locale.** Dates, numbers and money are written in `en-US` unless you pass `locale` (a BCP 47 tag, such as `pt-BR`). Pass it to every component that formats one; the calendar grid follows it.
- **Texts in `labels`.** Every text a component brings is in English, and your app can replace each one: through `labels` or a text prop, or through the `schema` or `definition` a block takes. Links go through `renderLink`. Portuguese words for statuses, priorities and properties come ready in `ptBRVocabularyLabels`. See [Texts in English](migrate-to-package.md#12-texts-in-english).

## Blocks

179 blocks. A block is installed and then edited. It lands in `blocks/<group>/<block>`, or `blocks/<group>/<entity>/<block>` when the group holds several entities (Auth, Settings, CRM), and is imported from its own folder:
162 blocks. A block is installed and then edited. It lands in `blocks/<group>/<block>`, or `blocks/<group>/<entity>/<block>` when the group holds several entities (Auth, Settings), and is imported from its own folder:

```bash
npx @tc96/cli add login-1 card-1
```

```tsx
import { Login1 } from '@tc96/blocks/auth/login/login-1'
import { Card1 } from '@tc96/blocks/card/card-1'
```

| Group | Items | Count |
| --- | --- | --- |
| Auth | `login-1` to `login-10`, `signup-1`, `signup-2`, `signup-3`, `signup-6`, `otp-1`, `forgot-password-1`, `forgot-password-2`, `forgot-password-6`, `reset-password-1`, `reset-password-2`, `reset-password-6`, `magic-link-6` | 22 |
| Settings | `settings-account-1` to `-4`, `settings-preference-1` to `-3`, `settings-workspace-1` and `-2`, `settings-catalog-1` to `-10`, `settings-security-1`, `settings-role-permission-1`, `settings-integration-1` to `-8`, `settings-notification-channel-1` | 30 |
| Dashboard | `dashboard-1` to `dashboard-7` | 7 |
| Widget | `crm-widget-1` to `-4`, `finance-widget-1` to `-6`, `gamification-widget-1` to `-6`, `productivity-widget-1` to `-5` | 21 |
| Card | `card-1` to `card-9` | 9 |
| List | `list-1` to `list-6` | 6 |
| Empty state | `empty-state-1` to `empty-state-6` | 6 |
| Timeline | `timeline-1` to `timeline-4` | 4 |
| Onboarding | `onboarding-1` to `onboarding-3` | 3 |
| Flow editor | `flow-1`, `flow-2` | 2 |
| Rich text editor | `rich-text-editor-1` to `rich-text-editor-5` | 5 |
| View settings | `view-settings-1` to `view-settings-5` | 5 |
| Record dialog | `record-dialog-tasks-1`, `record-dialog-tasks-2`, `record-dialog-calendar-1`, `record-dialog-documents-1`, `record-dialog-documents-2`, `record-dialog-documents-3`, `record-dialog-leads-1`, `record-dialog-contacts-1`, `record-dialog-projects-1`, `record-dialog-legal-1`, `record-dialog-finance-1` to `record-dialog-finance-7` | 17 |
| Record group | `record-group-1` (fields), `record-group-2` (list), `record-group-3` (metrics), each with one schema per category | 3 |
| Record preview | `record-preview-1` (groups), `record-preview-2` (tabs), `record-preview-3` (documents, with a cover), each with one schema per variation | 3 |
| Record properties | One block per entity: `record-properties-calendar-1`, `record-properties-contacts-1`, `record-properties-leads-1`, `record-properties-legal-1`, `record-properties-notes-1`, `record-properties-projects-1` | 6 |
| Chat | `chat-1` | 1 |
| Hero | `hero-1` (product pitch beside the product art), `hero-2` (integrations over an isometric grid) | 2 |
| Blog | `blog-section-1` (post index grid), `blog-section-2` (cover story cards) | 2 |
| Data | One block per domain: `calendar-1`, `documents-1`, `documents-2`, `inbox-1`, `inventory-1`, `marketing-1`, `projects`, `team-1`. One block per kind of record: `crm-1` (people), `crm-2` (companies), `crm-3` (leads); `finance-1` (entries), `finance-2` (receivables), `finance-3` (statement), `finance-4` (payments), `finance-5` (client money); `legal-1` (matters), `legal-2` (deadlines), `legal-3` (publications), `legal-4` (court monitoring), `legal-5` (contracts), `legal-6` (fees), `legal-7` (clients); `revenue-1` (renewals), `revenue-2` (regions); `support-1` (tickets), `support-2` (routing rules); `tasks-1` (flat list), `tasks-2` (with sub-tasks) | 29 |

The numbers are those of the current version; `tc96 --help` lists the items of the one you run. Looking for an older name? See [Block names that changed](./migrate-to-package.md#10-block-names-that-changed).

The frame of the app is not a block: build it with the `app-shell` and `navbar` patterns of `@tc96/ui`, as in the `Patterns/App Shell` and `Patterns/Navbar/Compositions` stories.

A number with its trend is not a block either: use `MetricWidget` of `@tc96/ui`, as in the `Patterns/Stats` stories.

### Blocks that need one more step

**Flow editors** (`flow-1` and `flow-2`) bring `@xyflow/react`. Import its stylesheet once in your global CSS, or the canvas does not place nodes and edges:

```css
@import '@xyflow/react/dist/base.css';
```

**Auth pages** are whole pages: mount one on the route.

```tsx
import { Login1 } from '@tc96/blocks/auth/login/login-1'
```

You pass `pending`, `error` and `fieldErrors` and receive `onSubmit(values)` after the native constraints pass. They never fetch, keep a session or import an auth provider; a link only appears when you pass its `href`.
