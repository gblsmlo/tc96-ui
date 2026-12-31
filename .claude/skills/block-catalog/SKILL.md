---
name: block-catalog
description: Writes or audits the blocks of this repository against the BLOCK-* rules. Write mode adds a block, a group or a category, or renames, moves, splits or removes a block, with its folder, catalog entry, story, composition graph and names changed together. Audit mode reads one block, a group, a category, a diff or the whole catalog and returns findings with file:line and the rule, changing nothing. Use when someone says "create a block for X", "add login-11", "where does this block go", "rename this block", "which category", "audit the blocks", "review the catalog", "is this name right", "why does blocks:check fail" or "are these two blocks the same". Not for installing a block in a consumer's repository (packages/skills block-write), changing a pattern or a primitive, writing only a story (sb-writer) or releasing the CLI (npm-release).
---

# Blocks of the catalog

The rules live in `docs/foundations/blocks.md` (`BLOCK-*`). This skill is the
order to apply them in. When the two disagree, the foundation wins: say so in
the report.

## Pick the mode

- **Audit**: the request asks to review, check, compare or explain. Change no
  file, not even an obvious fix.
- **Write**: the request asks to create, rename, move, split, remove or fix.
- Not clear: audit, then ask.

## Read first, in both modes

1. `docs/foundations/blocks.md`: the rules.
2. `docs/BLOCKS.md`: the categories, how to choose one, and the exceptions.
3. `packages/registry/src/catalog.ts`: every block, with title and description.
4. In `packages/blocks/src/AGENTS.md`, the rows and invariants of the group.

## One name gives every address

| From `record-dialog-tasks-1` | Is |
|---|---|
| Group | `record-dialog-tasks` |
| Category, from the catalog entry | `records` |
| Folder | `packages/blocks/src/records/record-dialog-tasks/record-dialog-tasks-1/` |
| Story file | `apps/storybook/src/blocks/records/record-dialog-tasks/record-dialog-tasks.stories.tsx` |
| Sidebar | `Blocks/Records/Record Dialog`, story `RecordDialogTasks1` |
| Texts in pt-BR, for the stories and the apps | `packages/locales/src/pt-BR/blocks/records/record-dialog-tasks.ts`, `recordDialogTasks1Texts` |
| Install | `tc96 add record-dialog-tasks-1` |

## Write

### 1. Decide before creating a file

Answer these in order and stop at the first "no". Show the answers to the
person when the request left any of them open.

1. **Is it a block?** It shows one entity for one use, with real content
   (`BLOCK-01`). A frame (`BLOCK-02`) or a piece with no entity is a pattern:
   `docs/architecture/layer-decision-map.md`.
2. **Is it new?** Search the titles and descriptions of the catalog. Another
   layout, state, density or text of a block that exists is not a new number
   (`BLOCK-10`, `BLOCK-11`).
3. **Which group?** An existing one when the entity and the kind of piece are the
   same. A new group follows `BLOCK-05`, `BLOCK-06` and
   `BLOCK-27`.
4. **Which number?** The highest number the group ever had, plus one. Look in
   `replacedItems` (`packages/registry/src/manifest.ts`) and in
   `git log --all --oneline -- 'packages/blocks/src/**/<group>-*'` for numbers
   that left (`BLOCK-08`).
5. **Which category?** The first row that is true in `docs/BLOCKS.md`. A new
   category or domain is a decision of the owner: ask.
6. **What title and description?** `BLOCK-26`. The title names the use case in two
   to five words, without the number and without "Block". The description is one
   sentence: what it shows, then what sets it apart from its neighbors.

### 2. Build it

A new block is only a story (`BLOCK-32`): do item 3, with the composition in its
`render` by `docs/STORYBOOK.md`, and stop. The other items are for a block that
still has a component.

Copy the shape of the closest block of the same group, or of the same category
when the group is new.

1. The folder: `<item>.tsx`, `index.ts`, `types.ts`, `labels.ts`, the skeleton
   when it loads data, and `composition.graph.json`. Contract: `BLOCK-12` to
   `BLOCK-15`, `BLOCK-28` and `BLOCK-31`. Texts default to English.
2. The entry in `catalog.ts`, beside its group, and in Summary and Records the
   `export *` line in the index of its folder (`blockIndexes`).
3. The story, in the file of the group, with the name of the component. Use the
   `sb-writer` skill for how to write it. Block stories have no `play`, and no
   unit test renders a block (`BLOCK-20`).
4. `itemCompanions` in `manifest.ts` when another block is useful with it. Never an
   import (`BLOCK-03`).
5. The row of the group in `packages/blocks/src/AGENTS.md` when it says something
   the code does not. The list of `docs/consumers.md` and the counts in
   `README.md`.

### 3. Rename, move, split or remove

- Everything moves in one change (`BLOCK-21`). Search for the old name in its three
  forms (`tasks-2`, `Tasks2`, `tasks2`), the old folder and the old story id
  (`blocks-<category>-<group>--<story>`).
- The old name goes to `replacedItems` and to the table of
  `docs/migrate-to-package.md` § 10.
- It is a breaking change (`!`) and needs the owner's yes before it starts.

### 4. Prove it

Run them scoped, one heavy run at a time:

1. `bun run blocks:check`
2. `bun run test:registry` and `bun run test:blocks`
3. `bun run typecheck` and `bun run storybook:typecheck`
4. The stories of the group, from `apps/storybook`:
   `bunx vitest run --project=storybook --maxWorkers=2 src/blocks/<category>/<group>/`
5. `bun run ui:build`, then `bun run public-api:check`. A changed public name
   needs the owner's yes before `--record`.

Never add an entry to `scripts/block-exceptions.json` to make a new block pass
(`BLOCK-22`).

## Audit

1. **Scope.** The block, group, category, diff (`git diff main...HEAD`) or whole
   catalog the request names. List the blocks in it before reading them.
2. **Run** `bun run blocks:check`. Each failure is a finding. It covers names,
   folders, sidebar, imports, titles and graphs: do not repeat that by hand.
3. **Read what the script cannot judge**, block by block:

   | Question | Rule |
   |---|---|
   | Does it show one entity for one use, and not a frame? | `BLOCK-01`, `BLOCK-02` |
   | Would a person choose between it and its neighbors by what they are for? | `BLOCK-10` |
   | Does a prop other than `context` switch the records or the actions? | `BLOCK-11` |
   | Does it fetch, store, or read a route, a session or a theme? | `BLOCK-12` |
   | Does it add up, compare with a limit, derive a state, read the clock or decide what a person may do? | `BLOCK-28` |
   | Loading, then error, then empty, then data? | `BLOCK-13` |
   | Is there a visible or announced text no prop replaces, or a default not in English? | `BLOCK-14` |
   | Does a `className` or `style` restyle a part of a pattern or a primitive? | `BLOCK-15` |
   | Does an HTML element of the block carry a look: a text, a color, a border? | `BLOCK-31` |
   | Does the group name a subject, and not a layout or a state the script does not list? | `BLOCK-27` |
   | Is it in the first category that is true, with the right domain? | `BLOCK-25` |
   | Do the title and the description match what the code draws, and tell it apart? | `BLOCK-26` |

4. **Exceptions.** An exception listed in `docs/BLOCKS.md` or
   `scripts/block-exceptions.json` is not a finding. A listed one whose issue is
   closed is.
5. **Check each finding** by opening the line again. Drop what the code does not
   show. A doubt is reported as a doubt, never as a finding.

Report the findings, most severe first, and nothing else that was not asked:

```
Scope: <what was read> (<n> blocks) · blocks:check: ok | <n> failures
1. <block> · BLOCK-nn · <file>:<line>
   <the line, quoted>
   <what is wrong, in one sentence>
Doubts: <one line each, or none>
Not checked: <what was left out and why, or nothing>
```

Severity: a broken contract (`BLOCK-03`, `BLOCK-04`, `BLOCK-11` to `BLOCK-13`,
`BLOCK-28`), then a
name or an address, then texts, look and catalog entry.
