---
name: block-write
description: Use when a tc96-ui block must be installed into a consumer monorepo and the consumer's code around it written — "install the auth media panel in lemind", "port login-6 to tc96-mono", "add the Tasks block to our tasks screen", "connect the CRM filters to the API", "keep the layout and sort in the URL", "update these blocks to the latest version", "migrate the old copy of the blocks". Prints the assembly prompt with the consumer's aliases (`tc96 add <item> --prompt`), runs `tc96 add` (and `tc96 init` when needed), migrates an older copy at another path, wires each page to the consumer's own actions, hooks, data, messages and routes instead of the reference fixtures, writes shared wiring once instead of per screen, keeps the behavior the block does not cover, updates the tests the block's structure breaks, then proves the result with the consumer's own gates and a browser check, scored by an 18-check list. Case references add the rules of a block family: auth forms, collection views. Not for building or changing a block inside tc96-ui, installing a theme, publishing the CLI, or using a ui component or pattern, which come from the `@tc96/ui` package (`bun add @tc96/ui`; `tc96 add` refuses them).
tags:
  - skill
  - tc96-ui
  - install
---

# Install a tc96-ui block and write the consumer code around it

The assembly prompt is the contract between tc96-ui and the consumer: it says where the files land, what the page mounts, which props carry the consumer's own logic, and which code is only a fixture. This skill runs that contract end to end and proves it. The scoring checklist is [references/checklist.md](references/checklist.md).

## Case references

A block family has rules of its own on top of the steps below. Find the case of every item in scope, read its reference before Step 1, and apply it at every step it names. An item with no case reference follows the steps alone.

| Case | Items | Reference |
| --- | --- | --- |
| Auth forms | `login-*`, `signup-*`, `reset-password-*`, `forgot-password-*`, `magic-link-*`, `otp-*` | [references/auth.md](references/auth.md) |
| Collection views | the data blocks (`tasks-2`, `documents-1`, `projects`, `crm-1`, `legal-1`, `finance-1`, `inbox-1`, `support-1`, `team-1` and the rest under the data category) | [references/collection.md](references/collection.md) |

A new case gets its own reference when a block family needs rules the steps do not hold; it is never added to this file.

## Inputs

| Input | Example |
| --- | --- |
| Consumer repo | a worktree of the consumer, for example lemind or tc96-mono |
| Items, one family at a time | `login-6 signup-6 reset-password-6 magic-link-6`, or `tasks-2 crm-1` |

`tc96` below means the `@tc96/cli` CLI run with the consumer's package runner (`bunx @tc96/cli`, `npx @tc96/cli`), from the consumer's root or with `--cwd <consumer>`.

## Rules

- Work in a git worktree of the consumer, never in a checkout another session uses. Do not commit unless asked.
- The installed block is never edited and never copied to make a variation. What changes between pages goes through its props. A need no prop covers is reported as a prompt gap with the block name and what is missing.
- The consumer owns its logic. A handler calls the consumer's action or hook; state comes from its state, validation and messages; every href is one of its routes; data comes from its API. Nothing from the prompt's Reference survives in consumer code.
- Wiring that more than one page needs (a state hook, a mapper, a preferences service, a submit helper) is written once in the consumer's shared layer and reused. Before writing one, grep for an existing one and extend it.
- A feature the consumer does not have is left out and reported. Never fake it with a no-op handler; leave the prop out.
- A prop carries only what its description says; never bend a label or another prop to make it carry something else.
- Texts come from the block. In Portuguese, `labels` starts from `@tc96/ui/locales/pt-BR/blocks/<entry>` and a definition or schema goes through `withTexts` of `@tc96/ui/core`; the app adds only the keys whose text differs. Never translate a text the library already has.
- A test or end-to-end assertion is never loosened to pass. It changes only to follow a new label, field or structure, and that change is listed under behavior changes.
- Behavior the consumer had and the block does not cover is kept around the block or passed through its props.
- Temporary files (prompts, logs) go in the temporary folder your instructions name, never in the consumer or tc96-ui.

## Step 1: Survey the consumer

Read before touching anything, and write the answers down; Step 4 needs them. The case reference adds its own items.

1. Aliases: `components.json` `aliases` (`ui`, `blocks`, `helpers`, `utils`) and the `exports` of the package that holds the blocks. `ui` and `patterns` name `@tc96/ui/web`; confirm the consumer depends on `@tc96/ui`.
2. Pages in scope: grep the app for the routes and page components the items replace or join, and for an earlier copy of the items (`grep -rn "blocks/.*<block-name>"`).
3. The frame around each page: the layout or wrapper that mounts it. A block that draws the whole page (`main`, its own panes) must not sit inside another page frame.
4. The consumer's logic for those pages: actions, hooks, data reads, validators, message helpers, route constants, assets, shared helpers that already do part of the wiring, and every view the page shows besides the block.
5. Its gates: typecheck scripts, formatter or linter config and its ignore list (`bunfig.toml [fmt]`, Biome, oxfmt, oxlint), boundary or architecture tests, and how its web app starts.
6. Its tests and end-to-end specs of those pages: grep them for the labels, headings, roles and `data-*` markers they select. Those are a contract: keep them through `labels` or record each one that must change.
7. Scope: which items get a page. An item the consumer does not support is installed only when the family needs it, with no page.

## Step 2: Generate the prompts

One prompt per item, printed by the CLI with the consumer's aliases; it writes no file:

```bash
tc96 add <item> --prompt --cwd <consumer> > <temp>/prompt-<item>.md
```

Read each prompt whole. Its sections and what to take from each are in [references/checklist.md](references/checklist.md#reading-the-prompt). The imports it shows are already the ones the installed files use (the folder is the same in both: `auth/login/login-6` in tc96-ui is `<blocks alias>/auth/login/login-6` in the consumer).

## Step 3: Install

Follow the prompt's Install section, once for the whole family:

1. `tc96 add <every item> --dry-run`. Run `tc96 init` only when the dry run stops with `Cannot find where ... points`; review its diff of the `exports` of the packages it touches and report the entries it added. If init refuses a layout it does not know (for example `cn` outside `packages/utils`), add the missing `exports` by hand.
2. `tc96 add <every item>`. Use `--overwrite` only for files that are the registry's; keep a consumer-owned file with `--yes`. The CLI's own type check may end inconclusive (for example a missing `vite/client` type) and say the install requires fixes: the consumer's typecheck in item 5 decides.
3. If Step 1 found an older copy at another path, migrate it as the prompt's Install step 5 says: diff the old and new `shared/`, re-point every importer, move local blocks that import the old `shared/` next to the new one, grep code and docs for the old path, delete the old folder.
4. Run the consumer's formatter on the installed folder, unless its ignore list excludes the folder on purpose; then leave the files as the registry wrote them.
5. Typecheck the package that holds the blocks now. A failure here is an install problem, not a wiring problem: fix it before Step 4.

## Step 4: Wire each page

For each page in scope, fill this table from the prompt's Mount table and the Step 1 survey, then write the page from it:

| Prop role | Consumer source |
| --- | --- |
| handler (`onSubmit`, `on*Change`, `onCreate`) | the consumer's action or hook, called with the block's values |
| state (`pending`, `error`, `fieldErrors`) | the consumer's state, its messages helper, its validator |
| data (records, options, `total`) | the consumer's read, through one mapper from its API shape |
| route (`*Href`, `renderLink`) | its real routes; `renderLink` when it has a client router |
| slot (`media`, `logo`) | its own asset or component, or left out |
| labels | only keys whose text differs |

- Apply the case reference's wiring rules.
- Every importer of a component, hook or helper you remove or change is found with grep before you change it, inside the scope or not, and is moved to the block or kept working.
- A view the consumer owns and keeps keeps its heading level, text, links and actions exactly as before; only its frame changes.
- Keep what the table cannot hold around the block: a session gate before it, a redirect after success, an alert or state view instead of it. A state view the block does not draw uses the consumer's own frame, styled to sit beside the block's.
- When the block draws the whole page, make the page's frame bare for that route (Step 1 item 3) instead of nesting two frames.
- Logic an out-of-scope page still uses is extracted into a shared function both call, so the two never drift.
- Compare the block with the old page, field by field and state by state, and write down every difference before touching tests. Then update each test and end-to-end spec those differences break, in the same change. When a locator loses its marker, the new locator still proves the same thing: the role plus the exact text the old marker stood for, never a bare role. A difference the block imposes and the consumer may not want is listed under behavior changes and under prompt gaps; keep the closest equivalent the block offers and say what it is.
- Prefer the consumer's existing prop names and helpers; do not add a dependency for the page.

## Step 5: Verify

Run the prompt's Acceptance list and the case reference's checks with the consumer's own commands, scoped to what changed, each with a timeout:

1. Typecheck of the package that holds the blocks, the shared layer you touched and the app.
2. Formatter or linter on the installed folder and the touched files.
3. The tests of the pages in scope, and unit tests of every shared helper you wrote. A test changes only when a label or structure it reads changed; say which and why. End-to-end specs that need services are not run here, so read each one against the new pages (every `fill`, `getByRole`, `getByLabel` and `locator`) and say in the report which you checked by reading.
4. Boundary or architecture checks, when the consumer has them.
5. `grep` the pages for every fixture name the Reference lists, for empty handlers (`() => undefined`, `() => {}`) and for the old import path.
6. Diff each page against its base version state by state (each view, each message, each link, each heading) and confirm every item of the Step 4 comparison is either kept or listed as a difference the block imposes.
7. Browser: start the consumer's web app (reuse a running one; never a second), open every page in scope at desktop width and at 375 px, run the case reference's browser checks, and read the console. An error from a backend that is not running is reported as such, not fixed. Stop the server and close the page afterwards.

## Step 6: Report

Score the run with [references/checklist.md](references/checklist.md) and the case reference's checks (pass, fail or n/a per check, with evidence) and report:

- What changed: installed, moved, removed and edited files; shared helpers written or extended; the prop table of each page.
- Verification: each command with time and counts; the browser result per page.
- Left out on purpose: each feature the consumer lacks.
- Consumer docs that the change makes stale (an old install path, a removed component), named for the owner.
- Code the change leaves unused (components, helpers, types), each with its remaining importers (tests only, or none), for the owner to remove.
- Behavior changes the block brings, and each test or end-to-end spec changed for them.
- Prompt gaps: every place the prompt was wrong or silent, and every need no prop covers, ready to file as an issue on the tc96-ui repository.
