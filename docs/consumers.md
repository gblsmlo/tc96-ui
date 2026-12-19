# Consumers

A consumer is the monorepo that receives the tc96 ui source. This page covers what it must look like, where each file lands and everything you can install.

- [Requirements](#requirements)
- [Layout](#layout)
- [components.json](#componentsjson)
- [Installing elsewhere](#installing-elsewhere)
- [The contract of every piece](#the-contract-of-every-piece)
- [Patterns](#patterns)
- [Blocks](#blocks)
- [ui components](#ui-components)

For the commands and their options, see [CLI](./cli.md).

## Requirements

- React 19, TypeScript and Tailwind CSS 4
- A monorepo with a `components.json` at its root
- Node 22 or newer to run the CLI

## Layout

The default is the tc96-mono layout: `@tc96/core`, `@tc96/primitives`, `@tc96/patterns` and `@tc96/blocks`, and `@tc96/utils` holds `cn`. Packages resolve through their `exports`, with no `tsconfig` `paths`. `tc96 init` creates the four packages when they are missing and prepares the aliases.

```text
components.json        written by tc96 init
packages/
  core/                @tc96/core
    src/helpers/       React-free functions          @tc96/core/helpers/*
    src/property-tone.ts
    src/composer-query.ts
  primitives/          @tc96/primitives
    src/components/    ui components                 @tc96/primitives/<component>
    src/hooks/         hooks of those components     @tc96/primitives/hooks/*
    src/lib/           modules of those components   @tc96/primitives/lib/*
  patterns/            @tc96/patterns
  blocks/              @tc96/blocks/<group>/<block>
  utils/               @tc96/utils, exports cn
apps/
  web/                 routes and pages
```

Imports only go down: blocks → patterns → primitives → core → utils. `core` has no React.

## components.json

```json
{
  "aliases": {
    "components": "@tc96/primitives",
    "ui": "@tc96/primitives",
    "utils": "@tc96/utils",
    "lib": "@tc96/primitives/lib",
    "hooks": "@tc96/primitives/hooks",
    "helpers": "@tc96/core/helpers",
    "patterns": "@tc96/patterns",
    "blocks": "@tc96/blocks"
  }
}
```

`components.json` is the only configuration. Editing an alias changes where its layer is installed.

## Installing elsewhere

To install a layer in another package or folder, change its alias. The alias must resolve in one of two ways:

- through the `exports` of the workspace package that owns it: `"./patterns/*": "./src/patterns/*.tsx"`
- through the root `tsconfig` `paths`: `"@acme/ui/patterns/*": ["./packages/patterns/src/*"]`

When an alias is missing:

- without `hooks` and `lib`, those files go under the `ui` directory;
- without `helpers`, `patterns` or `blocks`, the alias replaces the last segment of `ui`;
- the `blocks` alias only needs to resolve when you install a block.

`Text` and `IconFrame` are ui components kept in folders. When the CLI installs one, it also adds the folder's export to the ui package.

## The contract of every piece

- **Controlled.** Your app passes prepared data and handles the events. Nothing fetches, filters, sorts, persists or keeps a session.
- **No CSS, tokens or theme.** Only layout classes on top of your ui components. A theme is a separate install (`tc96 add --theme`).
- **Texts in `labels`.** Blocks take every text through `labels`, in Brazilian Portuguese by default, and links through `renderLink`.

## Patterns

25 patterns, all imported from the `patterns` alias:

```tsx
import { CollectionLayoutOutlet, TextProperty } from '@tc96/patterns'
```

| Pattern | What you get |
| --- | --- |
| `collection` | A set of records in six layouts (list, kanban, data grid, data table, gallery, calendar) with toolbar, view switcher, view settings, selection, action bar and pagination |
| `properties` | Displays for the fields of a record (text, date, select, person and others) and property groups |
| `editable` | Inline editing: a value that turns into its field in place |
| `checklist` | Items the user creates, completes, renames, reorders and deletes, with progress |
| `checkbox-card` | A bordered card that holds a checkbox, a title and a description; the whole card toggles it |
| `command` | A command palette: a searchable list of actions, optionally in a dialog, with groups, shortcuts and a footer of keyboard hints |
| `composer` | A message field with a send action, optional mentions and slash commands, and a suggestions popup |
| `record-dialog` | The dialog that creates and edits a record. Your handler returns `boolean` or `Promise<boolean>` and the dialog closes or stays open accordingly |
| `record-preview` | A sheet on the right that previews a record, with its header actions and an optional footer |
| `record-group` | A collapsible group of label and value rows, with optional header actions and footer |
| `record-status-list` | A list of background work on a record: the sources a dialog queries, the rows of an import |
| `state-surface` | Empty, no result, error, permission and not found states, and a guard that mounts its children only when there is data |
| `settings` | A divided card of settings rows, each with title, description and its control |
| `page` | Two page shells: with a collapsible sidebar, and with the content centered |
| `list` | A row with icon, title, description and actions, usable as a static row, a link, a button or the label of a radio or checkbox |
| `wizard` | A multi-step flow with the steps in a side nav and previous and next actions you can cancel to validate |
| `stats` | One number per card: label, value and trend, optionally with an area chart under it |
| `charts` | A scatter plot over prepared rows |
| `widgets` | Dashboard widgets in four groups: finance, productivity, CRM and gamification |
| `rich-text-editor` | A block editor on [Plate](https://platejs.org): headings, quote, nested lists, marks, floating toolbar, `/` menu and a separate title |
| `chats-panel` | A titled list of conversations for an inbox, with avatar, unread count, channel mark and preview |
| `chat-assistant` | An AI assistant card for an editor: greeting with suggestions, conversation and composer |
| `flow-canvas` | A graph editor on [React Flow](https://reactflow.dev), with controls, minimap and shortcuts |
| `flow-step-library` | The panel of draggable step types beside a flow canvas |
| `flow-inspector` | The side panel with the details, status and logs of a flow step |

## Blocks

177 blocks. A block is installed and then edited. It lands in `blocks/<group>/<block>` and is imported from its own folder:

```bash
npx @tc96/cli add login-1 app-shell-collapsible-sidebar
```

```tsx
import { Login1 } from '@tc96/blocks/auth/login-1'
import { AppShellCollapsibleSidebar } from '@tc96/blocks/shell/app-shell-collapsible-sidebar'
```

| Group | Items | Count |
| --- | --- | --- |
| Application shell | `app-shell-collapsible-sidebar`, `app-shell-floating-sidebar`, `app-shell-inset-sidebar`, `app-shell-section-rail` | 4 |
| Auth | `login-1` to `login-10`, `signup-1`, `signup-2`, `signup-3`, `signup-6`, `otp-1`, `forgot-password-1`, `forgot-password-2`, `forgot-password-6`, `reset-password-1`, `reset-password-2`, `reset-password-6`, `magic-link-6` | 22 |
| Settings | `settings-account-1` to `-4`, `settings-preference-1` to `-3`, `settings-workspace-1` and `-2`, `settings-catalog-1` to `-10`, `settings-security-1`, `settings-role-permission-1`, `settings-integration-1` to `-8`, `settings-notification-channel-1` | 30 |
| Dashboard | `dashboard-1` to `dashboard-7` | 7 |
| Stats | `stats-1` to `stats-7`, `stats-finance` | 8 |
| Card | `card-1` to `card-9` | 9 |
| List | `list-1` to `list-6` | 6 |
| Navbar | `navbar-1` to `navbar-12` | 12 |
| Layout | `layout-1` to `layout-5` | 5 |
| Empty state | `empty-state-1` to `empty-state-6` | 6 |
| Timeline | `timeline-1` to `timeline-4` | 4 |
| Onboarding | `onboarding-1` to `onboarding-3` | 3 |
| Flow editor | `flow-1` to `flow-4` | 4 |
| Rich text editor | `rich-text-editor-1` to `rich-text-editor-5` | 5 |
| View settings | `view-settings-1` to `view-settings-5` | 5 |
| Record dialog | `record-dialog-task-1`, `record-dialog-task-2`, `record-dialog-calendar-1`, `record-dialog-document-1`, `record-dialog-document-2`, `record-dialog-document-3`, `record-dialog-3`, `record-dialog-4`, `record-dialog-7`, `record-dialog-legal`, `record-dialog-finance-1` to `record-dialog-finance-7` | 17 |
| Record group | `record-group-1` (fields), `record-group-2` (list), `record-group-3` (metrics), each with one schema per category | 3 |
| Record preview | `record-preview-1` (groups), `record-preview-2` (tabs), `record-preview-3` (documents, with a cover), each with one schema per variation | 3 |
| Record properties | One block per domain: `record-properties-calendar`, `-contacts`, `-leads`, `-legal`, `-notes`, `-projects` | 6 |
| AI chat | `ai-chat-1` | 1 |
| Data | One block per domain: `calendar-1`, `crm`, `documents`, `finance`, `inbox-1`, `inventory`, `legal`, `marketing`, `projects`, `revenue`, `support`, `tasks`, `team` | 13 |

The numbers are those of the current version; `tc96 --help` lists the items of the one you run.

### Blocks that need one more step

**Flow editors** (`flow-1` to `flow-4`) bring `@xyflow/react`. Import its stylesheet once in your global CSS, or the canvas does not place nodes and edges:

```css
@import '@xyflow/react/dist/base.css';
```

**Auth pages** are whole pages: mount one on the route.

```tsx
import { Login1 } from '@tc96/blocks/auth/login-1'
```

You pass `pending`, `error` and `fieldErrors` and receive `onSubmit(values)` after the native constraints pass. They never fetch, keep a session or import an auth provider; a link only appears when you pass its `href`.

## ui components

74 items, installed on demand when a pattern or block needs them. A component you already have is kept as it is.
