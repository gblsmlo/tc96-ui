---
name: template-assembly
description: Use when a whole screen built from tc96-ui blocks must be assembled in a consumer monorepo, with its data, states and layers — "assemble the CRM template", "build the clients screen from the data blocks", "wire this page to our API", "where do the fetch, the hook and the block mapping go", "the screen flashes empty while it reloads", "add loading and error to this screen". Reads the guide of a template or page and the prompt of each block (`tc96 add <item> --prompt`), maps each part to one layer and one file (layout route, route, feature api, hook, page, block component, schema-ui), installs missing blocks, writes the layers bottom-up, passes one `pending` state for every read, error with retry and empty to the block as props instead of building a loading or empty component, then proves each state with the consumer's own tests and gates. Not for installing or porting a single block (block-write), changing a block or the tc96-ui library, installing a theme, or designing a backend API. Ui components and patterns come from `@tc96/ui`; `tc96 add` refuses them.
tags:
  - skill
  - tc96-ui
  - template
  - layers
---

# Assemble a tc96-ui template in a consumer

A template holds pages, and a page mounts blocks: Template → Page → Blocks. The template is the frame, routes and navigation: `AppShell`, a pattern of `@tc96/ui`, is mounted once in a layout route around the pages. A page is one screen: its blocks and data, inside `SingleShell` or `PageFrame` when it needs one. A page does not know `AppShell`.

This skill decides where each part lives in the consumer, who owns each state, and proves every state. Installing a single block is [block-write](../block-write/SKILL.md); this skill uses it for every block the screen needs and adds what block-write does not cover: the layers around the blocks and the data states.

The layer table, folder tree and code examples are in [references/layers.md](references/layers.md); the states contract, the tests and the anti-patterns are in [references/states.md](references/states.md).

## Inputs

| Input | Example |
| --- | --- |
| Consumer repo | a worktree of the consumer |
| Template, page or blocks | `templates/saas-crm`, `templates/saas-crm/tasks`, or `crm-1` |
| Data source | the consumer's real API, client and data library |

`tc96` means the `@tc96/cli` CLI run with the consumer's package runner, from the consumer's root or with `--cwd <consumer>`.

## Rules

- The tc96 UI (components and patterns from `@tc96/ui`, blocks copied into the consumer's blocks package) owns every visual decision, loading included: skeleton, rows kept dimmed while a newer read runs, disabled bulk actions, the busy announcement in its own live region, empty and error surfaces. The consumer supplies data and passes the state as props.
- The consumer never writes a loading, skeleton, empty or error component, a status or live region of its own for loading, or its own copy of a block part.
- The page calls hooks and never the api layer: writes, preview reads and pagination live in hooks. A `role="alert"` for a failed action and the first-use empty page are the only markup of its own the page may add.
- The screen's hook returns `error` for a block that takes `error` and `onRetry`; it never reuses a hook that throws to the route (`throwOnError`). A screen built from patterns that take no `error` shows its read error at the route's error boundary with the tc96 `StateSurface`.
- A copied block is never edited. A capability the block lacks is reported with the block name and what is missing; the screen keeps the closest thing the block offers.
- Imports go down only: route, page, block component, hook, api. The blocks package and `@tc96/ui` never import an app.
- Use the consumer's own data library, router and conventions. The examples use TanStack Query and Router because the reference consumer does; they are examples, not requirements.
- Work in a git worktree of the consumer. Do not commit unless asked. Temporary files go in the temporary folder your instructions name.

## Step 1: Read the contract

1. For a template or a page, read its guide once: `tc96 add templates/<template>[/<page>] --prompt --cwd <consumer>`. It gives the pages, their routes and these relations:
   - `contains`: a part is drawn inside another.
   - `opens`: a gesture in one block opens another. The page holds what is open, and for which record.
   - `alternative`: a block that can take the place of another. It is not installed with the template; choose it only when its condition holds.
   - `navigates`: a gesture leads to another page. The consumer's router does it.
2. Then read the prompt of each block: `tc96 add <blocks> --prompt --cwd <consumer>`. Read each one whole. Without a template item, this is the first step, and you write the relations yourself.
3. Survey the consumer: its aliases, its data library and client, its router and layout routes, the app shell it already has, how its screens are laid out (apps, features), its tests and gates. Follow the layout it already has; [references/layers.md](references/layers.md) is the default when it has none.

## Step 2: Map the guide to layers

Fill this table before writing code. Each row is one file.

| Part or concern | Layer | File |
| --- | --- | --- |
| `AppShell`, menu, active item, breadcrumb (once per app) | layout route | `routes/_app` |
| URL params, prefetch, error boundary | route | `routes/_app/<screen>` |
| HTTP call and wire to domain mapping | feature api | `features/<f>/api/...` |
| Queries and states | feature hook | `features/<f>/hooks/...` |
| `SingleShell` or `PageFrame`, block placement, `opens` state, first-use page | feature page | `features/<f>/pages/...` |
| One block | feature component | `features/<f>/components/<block>/<block>.tsx` |
| The block's view settings schema | feature component | `.../<block>/schema-ui.ts` |

A part or relation with no row is one you forgot; a row with none is code the screen does not need. A page the template frames goes under the layout route; a page with no frame does not.

## Step 3: Install the blocks

For a template or a page, install its blocks with one command: `tc96 add templates/<template>[/<page>]`. It writes blocks only; the pages, routes and data are yours. Otherwise run block-write for the blocks that are not in the consumer yet, one family at a time, and stop at its Step 3 (install and typecheck). The wiring below replaces its Step 4 for blocks that sit inside this screen. `AppShell`, `SingleShell` and `PageFrame` are not installed: import them from `@tc96/ui/web`.

## Step 4: Write the layers, bottom-up

1. api: the HTTP call and the mapping to the shape the block takes. One query options object per read, with a key that includes every dependency.
2. hook: runs the queries and returns the data plus `pending` (`isPending || isPlaceholderData`) and `error`, and the catalog loading flags. No JSX.
3. block component and `schema-ui.ts`: map domain data and callbacks to the block's props and pass the states. A schema is data only, built from the block's exported default schema.
4. page: `SingleShell` or `PageFrame`, which blocks go where, what `opens` what, the first-use page. No `AppShell`, no fetching, no import of the api layer.
5. route: URL params, loader or prefetch, mounts the page.
6. layout route: `AppShell`, once. Skip it when the app already has one; add the menu item only.

Take each prop from the block's prompt (Mount table). Every handler calls the consumer's real action; a feature the consumer lacks is left out and reported, never a no-op.

## Step 5: Wire and prove every state

Pass the states exactly as [references/states.md](references/states.md) defines them, then write one test per state in the consumer's own test setup:

1. First load: skeleton shown, no rows.
2. Reloading: `pending` while a newer read runs; the rows stay on screen, dimmed, and the block announces its loading label in its own live region.
3. Error: the block's error surface and a retry that reads again.
4. Empty: data read with zero records shows the block's empty state.

A test never reaches into the block's markup beyond what a user sees (roles, text, busy state).

## Step 6: Gates and report

Run, scoped to what changed and each with a timeout: the consumer's typecheck, its lint and format check, the tests of the screen, its boundary checks. Grep the screen for an own skeleton, spinner or empty component, and for any edit under the installed blocks folder (`git status` shows only added files there) and for any copy of a `@tc96/ui` component.

Report:

- What changed: one line per file, with its layer.
- Verification: each command with counts; each state and the test that proves it.
- Left out on purpose: features the consumer lacks.
- Gaps for tc96-ui: each missing block capability, ready to file as an issue.
