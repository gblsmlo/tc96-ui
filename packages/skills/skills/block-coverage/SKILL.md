---
name: block-coverage
description: Use when a capability or a whole domain of a consumer app must follow the tc96-ui blocks made for it, and the result must be measured — "does our CRM follow the installed blocks", "take finance to 90% coverage", "do for legal what we did for the CRM", "which block features do we not use yet", "are we editing the blocks", "create the wrappers for these pages". Maps each screen to its block, counts what the block offers and what the app really uses, moves every block behind one wrapper component of the feature, sends each gap to its owner (props, schema, domain, or the library), and proves the number with file:line evidence. Not for installing or updating one block (block-write), deciding the layers and states of a new screen (template-assembly), or changing a block inside tc96-ui.
tags:
  - skill
  - tc96-ui
  - coverage
  - wrapper
---

# Take a capability to full use of its blocks

A capability follows its blocks when three things are true:

1. Each of its screens renders the block made for that record.
2. The app uses what the block offers, with its own data: the coverage, above 90% unless the owner sets another target.
3. The installed block is untouched, and one wrapper component in the feature holds everything that is ours.

This skill measures the three, closes the gaps and proves the result. It uses [block-write](../block-write/SKILL.md) to install a block and [template-assembly](../template-assembly/SKILL.md) for the layers and states of a screen.

- How to count: [references/coverage.md](references/coverage.md)
- How to write the wrapper: [references/wrapper.md](references/wrapper.md)

`tc96` is the `@tc96/cli` CLI run with the consumer's package runner. `<skill>` is the folder of this file.

## Rules

- **An installed block is never edited**, not even for one prop and not even "until the next release". An edit is erased by the next `tc96 add --overwrite`.
- **The content stays in the feature.** A wrapper component of the feature imports the block, passes our data, texts and options, and the page renders the wrapper. Only the wrapper renders the block.
- **What props cannot do is a gap of the library.** It is added to tc96-ui, published and installed. The wrapper never imitates it with markup of its own, a copy of the block or a `className`.
- **The list of items is closed before the work starts.** An item the domain does not have stays in the total, as not covered, with its reason. Never remove one to raise the number.
- **An item is covered only with real data and a command that works.** A fixture, a no-op handler or a field nobody fills is not coverage.
- **New domain work needs the owner's yes**: a table, a permission, an endpoint or a field that exists only to cover an item.
- Work in a worktree of the consumer. Do not commit, push or open a pull request unless asked.

## Step 1: Map screens to blocks

1. List the routes of the capability: its lists, the page of each record, its dialogs, previews and dashboards.
2. Give each one its block. `tc96 --help` prints the name of every block; the candidates are the ones of the domain and of the kind of screen (`record-single-*`, `record-dialog-*`, `record-preview-*`, `*-widget-*`, `*-dashboard-*`, `settings-*`). Choose by what the block is for, read in its prompt (`tc96 add <block> --prompt`), not by its name: the list has no descriptions. In the CRM, for example, the page of a lead is `record-single-crm-1`, while `record-single-crm-2` to `-4` are for the accounts, contacts and opportunities of a sales team.
3. Look for screens that skip the blocks: a dialog, a preview, a summary or a settings page drawn with the app's own components. `survey.ts usage` cannot show them, because they import no block.
4. A screen with no block is listed apart, out of the total. A screen with two blocks that fit is a question to the owner; do not pick one.
5. Before proposing a block in place of a component of the app, list what the component does that the block does not. When something would be lost, it is a gap of the library, and the component stays.

## Step 2: Measure the start

Run the three measures before changing anything and keep the output; the report compares with it.

| Measure | Command |
| --- | --- |
| What each block offers | `bun <skill>/tools/survey.ts inventory <definition or schema file>...` |
| Who renders each block | `bun <skill>/tools/survey.ts usage <the app's source folder>` |
| Which blocks were edited | `tc96 add <installed blocks> --diff`, with the CLI at the version of the installed `@tc96/ui` |

`--diff` also shows files the blocks share, such as `helpers/`. A difference there or in a block is an edit when a commit of the consumer made it after the install, and an older version when it came with the install: `git log -- <file>` tells. When the difference came in the commit of the install itself, the log cannot settle it: say so and leave the file as it is. A `create` for a block the app already has means it was installed at an older path. Update an older version with block-write; do not count it as an edit.

Then write the coverage table as [references/coverage.md](references/coverage.md) says, and give the owner the number per screen. When the target is already reached, what is left is the wrappers, the edits and the proof: do not look for new work to raise it further.

## Step 3: Send each gap to its owner

Every item not covered, and every edit found, takes the first row that fits:

| The gap | Goes to |
| --- | --- |
| The app has the data and the block has the prop | the wrapper |
| The app has a field or an action the block does not | the definition (`extendCollection`) or the schema the app passes, in the `config/` of the feature |
| The block has it and the domain does not | the domain, after the owner's yes; without it, not covered |
| No prop, definition or schema reaches it | tc96-ui: name the block, the prop that is missing and the screen that needs it |

Show the owner this list, with the coverage each group would bring, before building the third and fourth groups.

## Step 4: Build

1. Install what is missing with block-write.
2. Write one wrapper per block and screen, as [references/wrapper.md](references/wrapper.md) says. A page that renders a block today moves to a wrapper first, with no change on screen, and only then gains items.
3. Build the approved domain work bottom-up, with the consumer's own rules and tests.
4. When the feature starts to import another one, update what the consumer uses to select tests or check boundaries.

### An edit that is already in an installed block

1. Leave the edit where it is while the screen depends on it, and add no other.
2. Take the need to tc96-ui.
3. When the version that has it is published, install the block again with `--overwrite` and confirm that `--diff` shows no change in the files of the block.
4. A pull request that adds an edited block stays a draft until then.

## Step 5: Prove

1. Run the three measures again. `usage` reports no block rendered by a page or a route in scope; `--diff` shows no edit in the blocks in scope.
2. Fill the coverage table from the code, not from memory or from the report of another session: open each `file:line`.
3. Install the dependencies of the worktree, then run the consumer's scoped tests and typecheck.
4. For a page that only moved to a wrapper, compare the HTML of the page before and after, with the same record. It is the best proof that nothing changed on screen.
5. Open each screen in the browser, on desktop and at 375 px, with records that fill it, and use every command that was added. Look at the image, not only at a measure: a measure counts as proof only when it fails without the fix.
6. Say, for each covered item, whether it was seen in the browser or only read in the code.

## Step 6: Report

- Coverage before and after, per screen and in total, and every item not covered with its reason.
- The wrapper of each block, and the pages that still render one directly.
- Blocks still edited, and what each waits for in tc96-ui.
- The screens with no block, and the ceiling of each screen a decision or the domain limits.
- What was not verified.

The work is done only when the target is reached, no page in scope renders a block and no block in scope is edited. When only the last one is missing, say that it waits for the library; do not call it done.
