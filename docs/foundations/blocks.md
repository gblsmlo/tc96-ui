---
title: Blocks
kind: foundation
version: 4.0.0
description: "What a block is, how it is named and how it is built: its files, its layers and its limits, with the BLOCK-* rules. Read before adding, renaming, splitting or reviewing a block."
origin: tc96-ui
local-changes: []
defines: BLOCK
rules: [PRIMITIVE, PATTERN]
aliases:
  - block naming
  - block architecture
---
# Blocks

## Contents

1. What a block is
2. Name
3. Architecture
4. A block that still has a component
5. Commands
6. History

The three layers of the interface are in [primitives.md](primitives.md). Which of them
owns a piece of code, and where a fix goes: `PATTERN-03` to `PATTERN-06`.

## 1. What a block is

A block shows one entity for one use, with real content: the members of a team with
their role. It is built with patterns and primitives, and it is an example the app
reads, not code the app imports.

- **`BLOCK-01` One use case.** A block renders one entity for one use, with its real
  fields, texts and actions. A schema passed to one pattern is not a block: it goes to
  the guide of the pattern, and the app copies it from there.
- **`BLOCK-32` A block is a reference.** Its story mounts the patterns and the
  primitives, with the texts and the data of the use case, and whoever builds the screen
  copies that composition into the app. A new block is only a story: no component, no
  registry entry and no package entry. A published block keeps its component, with no
  new prop, until no app imports it (section 4). What two blocks repeat and an app
  should not build again becomes a part of a pattern (`PATTERN-04`).
- **`BLOCK-02` A frame is not a block.** A component whose only job is to place the
  consumer's content in empty regions, such as an app shell or a page layout made of
  slots, is a pattern.

## 2. Name

A name is a group and a number: `Tasks2`, `SingleTask1`.

### The group

- **`BLOCK-05` The group is the name without its number.** `record-dialog-tasks-1`
  belongs to the group `record-dialog-tasks`. The sidebar shows the group in full words,
  in the same singular or plural: `Chat Init`. An acronym counts as a word: `CRM` is
  `crm`. Some groups have a shorter page, and the story keeps the full name:
  [BLOCKS.md](../BLOCKS.md#sidebar-pages) lists them.
- **`BLOCK-06` The name is unique without the category.** When the entity already names
  another group, the new group opens with what it does with that entity:
  `record-dialog-tasks` beside `tasks`, `finance-widget` beside `finance`. The category
  is never part of the name to be installed. The page of one record names it in the
  singular: `single-contact`.
- **`BLOCK-27` The group names a subject.** A layout that fits any subject, such as a
  card, a list, a table, a grid, a board, a timeline, a row of stats or a summary, is
  never a group: `jobs`, not `card`. A state, such as empty, loading or error, is never
  one either: it belongs to the block that shows the data. Two blocks that only look
  alike belong to different groups. `dashboard` is the one group with no subject,
  because a dashboard joins several on one page. A record is a way to show an entity, not
  an entity: the page of one is `single-<entity>`, and it sits with its entity.

### The number

- **`BLOCK-07` Always a number.** The number starts at 1, also when the group has one
  block, with no leading zero. A name never describes a variation (`TasksTable`) in
  place of the number: the description of the story does.
- **`BLOCK-08` A number is permanent.** A new block takes the next number of its group. A
  published number is never reused, and a gap is never closed.
- **`BLOCK-10` A number is a use case.** A new number exists only when a person would
  choose between the two blocks by what they are for: other records, other fields or
  another flow. `Team1` lists the members of a team with their role; `Team2` shows how
  busy each one is.
- **`BLOCK-11` No prop switches the use case.** A prop such as `context` or `variant` that
  changes the records or the actions of a block is a set of numbers written as one block,
  and is split.

| The difference is | Then |
|---|---|
| other records, or another flow | new number |
| list, kanban or table of the same records | same block, layout state |
| loading, error or empty | same block, state |
| density, order, hidden column | same block, state or definition |
| texts, language, tenant data | same block, props |
| a look the pattern does not have | change in the pattern |

### The same name everywhere

- **`BLOCK-09` One name in every place.** The forms below come from the same name, and no
  other form exists. A block that is only a story has the first two rows, and its texts
  in `packages/locales`.

| Place | Form | Example |
|---|---|---|
| Story | the component | `Tasks2` |
| Sidebar page | category, group in words | `Blocks/Data/Tasks` |
| Component | PascalCase | `Tasks2` |
| Props type | component + `Props` | `Tasks2Props` |
| Definition, parts or schema it exports | camelCase + role | `tasks2Definition` |
| Registry item | kebab-case | `tasks-2` |
| Folder and main file | category, group, item | `data/tasks/tasks-2/tasks-2` |

## 3. Architecture

### Files

The blocks of the group `team`, of the category `data`:

```
apps/storybook/src/blocks/data/team/
├── team.stories.tsx        one story per block: Team1, Team2
└── fixtures/
    ├── team-1.ts           the sample data of Team1
    └── team-2.ts
packages/locales/src/pt-BR/blocks/data/
└── team.ts                 the texts of the group
```

- **`BLOCK-24` Three levels, the same everywhere.** A block lives in
  `<category>/<group>/<block>`: in the source, in the stories, in the sidebar and in the
  installed copy. No group has a level more or a level less. A category, or a group of
  one, may have an index, which is the only way into the package: a block has no path of
  its own, and no index holds every category. In an app, `tc96 add` writes the index with
  the blocks installed there, and no other. A block never imports an index. The ones that
  exist are in [BLOCKS.md](../BLOCKS.md#published-categories).
- **`BLOCK-25` A category says what the block is for.** A block has one category, from
  the list of [BLOCKS.md](../BLOCKS.md#categories), and a category enters the list with
  its first block. A business domain, such as finance or legal, is never a category: its
  blocks are in several.
- **`BLOCK-19` Shared code sits at the lowest common folder.** Blocks of one group share
  in the `shared` folder of the group; groups of one category, in that of the category.
  Code two categories need becomes a pattern, or a helper when it draws nothing.
- **`BLOCK-20` One page per group, one visible story per block, no test.** Each group
  keeps its story file, also when several share a page (`BLOCK-05`). A block has no story
  of a state or a behavior, no `play` and no unit test that renders it: its patterns prove
  those. A behavior no pattern proves is missing from the pattern, or belongs to the app.
  A story of a layout stays out of the sidebar.

### Layers

A block is the last layer: it imports patterns, primitives and helpers, and no pattern or
primitive imports it.

- **`BLOCK-04` Patterns and primitives are a dependency.** A block imports them by name
  from the published package. A copy of one inside a block is never accepted.
- **`BLOCK-03` Blocks do not import blocks.** Code two blocks need follows `BLOCK-19`.
  Items that are useful together are declared as companions of the item, never imported.
  The index of a category (`BLOCK-24`) re-exports its blocks and is not a block.
- **`BLOCK-23` No part of the frame inside a block.** A block brings no navbar, sidebar,
  breadcrumb or other part of an app shell, and has no slot for one: they belong to the
  layout of the app. A control that acts on the content of the block stays in it, in a
  toolbar beside that content. Only a story mounts the frame, around the block and never
  inside it: the `AppShell` around a whole page, such as a dashboard, and the `Navbar`
  above a section of `marketing/hero`.

### Example: a block on a pattern

`Tasks1` is a toolbar, a table, a board and a pagination, and the block mounts one
component: `Collection`. The block says what the screen has, and the pattern draws it.

```
Tasks1                        the story
└── Collection                the only pattern it mounts
    ├── toolbar
    │   ├── view switcher     all the tasks, and the saved views
    │   ├── settings menu     layout, sort, grouping, filters, columns
    │   └── create button
    ├── table or kanban       the cells and the card come from the block
    ├── selection bar
    └── pagination
```

The block gives `Collection` four things:

| Prop | Holds | In `Tasks1` |
|---|---|---|
| `definition` | what the screen has, as data, with no React | `tasks1Collection`, in `fixtures/tasks-1.ts` |
| `parts` | how one record looks: a cell per column, the card, the icons | `tasks1Parts`, in the story, with `SelectProperty`, `DateProperty` and others |
| `records`, `catalogs`, `state` | the page of tasks, the people and projects to choose from, what is picked | sample data, and the state the `render` keeps |
| `onStateChange`, `onAction` | what the person did | the `render` answers, in place of the app |

Each piece of the toolbar appears because of a key of the definition:

| On the screen | Key of the definition |
|---|---|
| view switcher | `views`; without it, the title takes its place |
| layouts in the settings menu | `layouts`, when there are two or more |
| sort, grouping and filters in the settings menu | `sorts`, `groupings`, `filters` |
| columns a person can hide | `hideable` in `columns` |
| "save preference" in the settings menu | `savePreference` |
| create button | `create`; with two or more `options`, a menu |
| selection bar | `selection` and `actions` |
| pagination | `pagination` and `pageSizes` |

So a block never mounts `CollectionToolbar`, `ViewSwitcher` or `ViewSettings` beside a
`Collection`: it changes the definition. Something of its own in the toolbar goes in a
slot of `parts`, such as `toolbarEnd`. What neither covers is missing from the pattern
(`BLOCK-15`).

What the person does takes one of two ways. A change of the view, such as another
layout, filter or page, comes by `onStateChange`. What changes a record or needs the
app, such as an edit, a move, a create or a saved view, comes by `onAction`.

### Limits

- **`BLOCK-12` Controlled.** Data comes in by props and every gesture goes out by a
  callback. A block never fetches, stores, reads a session or a route, or sets a theme.
  In a block that is only a story, the `render` does the part of the app with sample
  data: it keeps the state and answers the callbacks of the patterns.
- **`BLOCK-28` Ready values.** A block shows the values it receives. It never adds up,
  compares with a limit, derives a state or decides what a person may do: a business rule
  belongs to the app. A value that changes while the person types is asked for by a
  callback and comes back by props. A check between two fields of a form comes by the
  `validate` prop of the dialog, and the current day or time by a prop: only a running
  timer reads the clock. What only draws stays in the library: the length of a bar, the
  color of a negative number.
- **`BLOCK-15` The look belongs to the pattern.** A block uses the props a pattern or a
  primitive declares and never restyles its parts: a `className` on one only places it
  (margin, position, grid cell, width, growth) or lines up its digits (`tabular-nums`). A
  missing option is added to the pattern or the primitive.
- **`BLOCK-31` No look written by hand.** Text is a `Text`, and a plain row or column is a
  `Stack`. An HTML element of the block carries only the structure and the meaning of the
  page (`section`, `ul`, `dl`), with the classes that place its children. A story uses the
  piece of the library for everything that has one, a loose text included, and takes its
  texts from `packages/locales`. A look two groups draw follows `BLOCK-19`. An e-mail is
  the exception: a mail client reads no stylesheet and no CSS variable, so its story
  mounts the parts of React Email, with the colors of the theme written as hex.
- **`BLOCK-22` An exception is written down.** It names the block, the rule, the reason
  and the issue or plan phase that removes it. A new block enters with none.

## 4. A block that still has a component

Some blocks published before `BLOCK-32` still have a component
([BLOCKS.md](../BLOCKS.md#published-categories)). These rules apply only to them.

- **`BLOCK-21` A block enters or leaves whole.** Its registry entry, story, composition
  graph and public names change together. A renamed or split item answers its old name
  with the new one: the CLI for a copied block, the migration guide for a published one.
- **`BLOCK-18` One folder, one block.** The folder has the main file, the `index` with the
  public names and what only this block uses.
- **`BLOCK-17` The call to the pattern is easy to find.** The main file of a block mounts
  its patterns directly, so a change in a copied block is an edit in one file.
- **`BLOCK-13` States in a fixed order.** A block that shows loaded data takes `pending`,
  `error` and `onRetry`, and shows loading first, then error, then empty, then the data.
- **`BLOCK-14` The consumer chooses the language.** Each visible or announced text can be
  replaced through a prop, the definition or the schema. A text the block brings by
  default is in English, and each language of the library has it in `packages/locales`.
- **`BLOCK-16` Three ways to change a pattern's props, in this order.** The props of the
  block; the definition or the schema it accepts; in a copied block, the file. A published
  block has no file to edit: what is missing becomes a prop here, and until then the app
  composes the patterns itself.
- **`BLOCK-29` A published block is public API.** Its name, its props, the keys of its
  labels and the ids of its schema. To change or remove one is a breaking change, with a
  changeset and a line in the migration guide that has the old and the new.
- **`BLOCK-30` A heavy dependency has its own entry.** A heavy library that only some
  blocks need, and that the package does not have yet, is an optional peer. The blocks
  that need it have an entry apart, so an app without it never resolves it. A light one,
  such as a form library, is a common dependency.

## 5. Commands

| Run | To |
|---|---|
| `bun run blocks:check` | check the names, the folders, the sidebar, the imports and the exceptions |
| `bun run test:blocks` | run the unit tests of the definitions, rules and helpers in the folders of the blocks |

## 6. History

### 4.0.0

The page is about the name and the architecture of a block. `BLOCK-26` left: a block has
no title and no description apart from its story, and the catalog file is gone (owner,
2027-01-02). `BLOCK-25` no longer has a business domain as a label. `BLOCK-01` says that
a schema alone is not a block, so the groups `record-group-*` and `record-properties-*`
left, and with them `record-dialog-leads`, `-contacts`, `-campaigns` and
`record-preview-2` (owner, 2027-01-02). `BLOCK-27` says that a record is not an entity: its
page is `Single<Entity><n>` in Data, and the sidebar has no Records.

### 3.2.3

Shorter, in the shape of [primitives.md](primitives.md). The rules of a block with a
component are together, and the pages of the sidebar moved to
[BLOCKS.md](../BLOCKS.md#sidebar-pages). No rule changed meaning (owner, 2027-01-02).

### Before

- 3.0.0: a block is a reference read in Storybook (`BLOCK-32`).
- 2.0.0: one address per block; the group is the name without its number.
- 1.0.0: first version.

The entry of each version in between is in the git history of this file.
