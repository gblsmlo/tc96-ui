---
title: Blocks
kind: foundation
version: 3.2.2
description: "What a block is, how it is named, when a new number is born, where it lives, what its story shows and what a published one still promises, with the BLOCK-* rules. Read before adding, renaming, splitting or reviewing a block."
origin: tc96-ui
local-changes: []
defines: BLOCK
rules: [PRIMITIVE, PATTERN]
aliases:
  - block naming
  - block catalog
---
# Blocks

## Contents

1. What a block is
2. Name
3. Place in the catalog
4. When a new number is born
5. Contract
6. What the consumer changes
7. Files and stories
8. Exceptions
9. History

The model is `Team1` and `Team2`: the same entity, two use cases, two
numbers. `Team1` lists the members of a team with their role; `Team2` shows how
busy each one is.

## 1. What a block is

A block answers "show me this entity, for this use". A pattern answers "how
does this piece work", and has no entity ([patterns.md](patterns.md)). A primitive is
a single piece, such as a button ([primitives.md](primitives.md)). Which of the three
owns a piece of code, and where a fix goes: `PATTERN-03` to `PATTERN-06`.

| Piece | Has an entity and content | Delivered as | Example |
|---|---|---|---|
| Primitive | no | dependency | `Button` |
| Pattern | no | dependency | `Collection` |
| Block | yes | reference: a story that is read, and built in the app with the patterns | `Tasks2` |

A block is not installed (`BLOCK-32`). Some blocks published before that rule still
have a component; [BLOCKS.md](../BLOCKS.md#published-categories) lists them.

- **`BLOCK-01` One use case.** A block renders one entity for one use, with its
  real fields, texts and actions.
- **`BLOCK-32` A block is a reference.** Its story mounts the patterns and the
  primitives, with the texts and the data of the use case, and whoever builds the
  screen copies that composition into the app. A new block is only a story: no
  component, no catalog entry and no package entry. A published block keeps its component,
  with no new prop, until no app imports it. What two blocks repeat and an app should not
  build again becomes a part of a pattern (`PATTERN-04`).
- **`BLOCK-02` A frame is not a block.** A component whose only job is to place
  the consumer's content in empty regions, such as an app shell or a page
  layout made of slots, never enters the catalog.
- **`BLOCK-03` Blocks do not import blocks.** Code two blocks need follows
  `BLOCK-19`. Items that are useful together are declared as companions of the
  item, never imported. The index of a category (`BLOCK-24`) re-exports its
  blocks and is not a block.
- **`BLOCK-04` Patterns and primitives are a dependency.** A block imports them
  by name from the published package. A copy of one inside a block is never
  accepted.
- **`BLOCK-23` No part of the frame inside a block.** A block brings no navbar,
  sidebar, breadcrumb or other part of an app shell, and has no slot for one.
  They belong to the layout of the app that holds the page. A control that acts on the
  content of the block stays in it, in a toolbar beside that content. The story of
  a whole page, such as a dashboard, mounts the `AppShell` around it, to show the page
  where the app puts it.
  A public page has no app shell, so a story of `marketing/hero` may mount the pattern
  `Navbar` above its section, as a sibling, to show the first screen of the page. The
  section still has no navbar inside and no slot for one.

Some rules speak of a component, its props or its files. They apply only to a block
that still has one:

| Subject | Rules |
|---|---|
| the catalog entry, and entering or leaving whole | `BLOCK-21`, `BLOCK-26` |
| the folder and the main file | `BLOCK-17`, `BLOCK-18` |
| the props, the states and the default texts | `BLOCK-13`, `BLOCK-14`, `BLOCK-16` |
| the package | `BLOCK-29`, `BLOCK-30` |

In the table of `BLOCK-09`, a block that is only a story has the name of the story,
its page in the sidebar and its texts in `packages/locales`, and no other row. Its
`render` does the part of the app, with sample data: it keeps the state and answers the
callbacks of the patterns.

## 2. Name

A name is a group and a number: `Tasks2`, `RecordDialogTasks1`.

- **`BLOCK-05` The group is the name without its number.** `record-dialog-tasks-1`
  belongs to the group `record-dialog-tasks`. The catalog sidebar shows the group
  in full words, in the same singular or plural: `Chat Init`. An acronym
  counts as a word: `CRM` is `crm`. A `settings-<subject>`, a
  `<subject>-dashboard`, a `<subject>-summary`, a `<subject>-widget` and a `<subject>-email` group
  show only the subject, `Settings / Account`, `Dashboards / Finance`,
  `Summary / Finance`, `Widgets / Finance` and `Emails / Task`, and the story below keeps the full
  name, `FinanceWidget1`. The groups of a record show only what they are: every
  `record-group-<subject>` is on `Records / Record Group`, every
  `record-properties-<subject>` on `Records / Record Properties`, every
  `record-dialog-<subject>` on `Records / Record Dialog` and every
  `record-single-<subject>` on `Records / Record Single`, with a story per
  block, `RecordDialogTasks1`.
- **`BLOCK-06` The name is unique without the category.** When the entity already
  names another group, the new group opens with what it does with that entity:
  `record-dialog-tasks` beside `tasks`, `finance-widget` beside `finance`. The
  category is never part of the name to be installed. The page of one record
  names it in the singular, since it shows only one: `record-single-contact`,
  never `record-single-contacts`.
- **`BLOCK-27` The group names a subject.** A layout that fits any subject, such as
  a card, a list, a table, a grid, a board, a timeline, a row of stats or a summary, is never a group: `jobs`, not
  `card`. `dashboard` is the one group with no subject, because a dashboard joins several on one page: `Dashboard1`. Two blocks that only look alike belong to different groups. A state,
  such as empty, loading or error, is never a group either: it belongs to the
  block that shows the data.
- **`BLOCK-07` Always a number.** The number starts at 1, also when the group
  has one block, with no leading zero. A name never describes a variation
  (`TasksTable`, `StatsFinance`) in place of the number: the title does.
- **`BLOCK-08` A number is permanent.** A new block takes the next number of its
  group. A published number is never reused, and a gap is never closed.
- **`BLOCK-09` One name in every place.** The forms below come from the same
  name, and no other form exists.

| Place | Form | `Tasks2` | `RecordDialogTasks1` |
|---|---|---|---|
| Component | PascalCase | `Tasks2` | `RecordDialogTasks1` |
| Props type | component + `Props` | `Tasks2Props` | `RecordDialogTasks1Props` |
| Definition, parts or schema it exports | camelCase + role | `tasks2Definition` | `recordDialogTasks1Schema` |
| Registry item | kebab-case | `tasks-2` | `record-dialog-tasks-1` |
| Folder and main file | category, group, item | `data/tasks/tasks-2/tasks-2` | `records/record-dialog-tasks/record-dialog-tasks-1/record-dialog-tasks-1` |
| Sidebar page | category, group in words | `Blocks/Data/Tasks` | `Blocks/Records/Record Dialog` |
| Story | the component | `Tasks2` | `RecordDialogTasks1` |

## 3. Place in the catalog

- **`BLOCK-24` Three levels, the same everywhere.** A block lives in
  `<category>/<group>/<block>`: in the source, in the stories, in the sidebar and
  in the installed copy. No group has a level more or a level less. A category
  may have an index, so its blocks are also imported from the category: Auth has
  one, and Data, Dashboards and Widgets have one with the groups already published. Records has one per kind, such as `records/record-dialog`, with the blocks of
  every subject. AI Agents and Application have one
  per group, such as `ai-agents/chat-init`. In an app,
  `tc96 add` writes it with the blocks installed there, and no other. In the
  package, an index is the only way in: a block has no path of its own, and no
  index holds every category. A block never imports an index.
- **`BLOCK-25` A category says what the block is for.** A block has one category,
  from the list the project registers. A category enters the list with its first
  block. A business domain (finance, legal) is a label of the catalog entry, never
  a folder: it gathers blocks of several categories.
- **`BLOCK-26` The catalog says what each block is.** Every block has an entry
  with its category, a title and a description. The title is unique in the catalog
  and names the use case in a few words. The description says what the block shows
  and what sets it apart from the others of its group.

## 4. When a new number is born

- **`BLOCK-10` A number is a use case.** A new number exists only when a person
  would choose between the two blocks by what they are for: other records,
  other fields or another flow.
- **`BLOCK-11` No prop switches the use case.** A prop such as `context` or
  `variant` that changes the records or the actions of a block is a set of
  numbers written as one block, and is split.

| The difference is | Then |
|---|---|
| other records: receivables instead of entries | new number |
| another flow: the load of a team instead of its roles | new number |
| list, kanban or table of the same records | same block, layout state |
| loading, error or empty | same block, state |
| density, order, hidden column | same block, state or definition |
| texts, language, tenant data | same block, props |
| a look the pattern does not have | change in the pattern |

## 5. Contract

- **`BLOCK-12` Controlled.** Data comes in by props and every gesture goes out
  by a callback. A block never fetches, stores, reads a session or a route, or
  sets a theme.
- **`BLOCK-28` Ready values.** A block shows the values it receives. It never
  adds up, compares with a limit, derives a state or decides what a person may
  do: a business rule belongs to the app. A value that changes while the person
  types is asked for by a callback and comes back by props, as `onPreview` of
  `RecordDialogFinance3`. A check between two fields of a form is a rule of the
  app too, and comes by the `validate` prop of the dialog. So is the current day or
  time: the block takes it by a prop, and only a running timer reads the clock. What
  only draws stays in the library: the length of a bar, the color of a negative number.
- **`BLOCK-13` States in a fixed order.** A block that shows loaded data takes
  `pending`, `error` and `onRetry`, and shows loading first, then error, then
  empty, then the data.
- **`BLOCK-14` The consumer chooses the language.** Each visible or announced
  text can be replaced through a prop, the definition or the schema. A text the
  block brings by default is in English, and each language of the library has
  it in `packages/locales`.
- **`BLOCK-15` The look belongs to the pattern.** A block uses the props a
  pattern or a primitive declares and never restyles its parts: a `className` on
  one only places it (margin, position, grid cell, width, growth) or lines up its
  digits (`tabular-nums`). A missing option is added to the pattern or the primitive.
- **`BLOCK-31` No look written by hand.** Text is a `Text`, and a plain row or
  column is a `Stack`. An HTML element of the block carries only the structure and
  the meaning of the page (`section`, `ul`, `dl`), with the classes that place its
  children. A story uses the piece of the library for everything that has one, a loose
  text included, and takes its texts from `packages/locales`. A look two groups draw
  follows `BLOCK-19`. An e-mail is the exception: a mail client reads no stylesheet of the
  library and no CSS variable, so its story mounts the parts of React Email, with the
  colors of the theme written as hex.

## 6. What the consumer changes

The dependency belongs to the library, which is how a fix reaches every app. A
copy belongs to the consumer.

- **`BLOCK-16` Three ways to change a pattern's props, in this order.**
  1. The props of the block.
  2. The definition or the schema the block accepts, when it has one.
  3. In a copied block, the file: the props the block passes to the pattern. A
     published block has no file to edit: what is missing becomes a prop here, and
     until then the app composes the patterns itself.
- **`BLOCK-17` The call to the pattern is easy to find.** The main file of a
  block mounts its patterns directly, so the third way is an edit in one file.
- **`BLOCK-29` A published block is public API.** Its name, its props, the keys of
  its labels and the ids of its schema. To change or remove one is a breaking
  change, with a changeset and a line in the migration guide that has the old and
  the new.
- **`BLOCK-30` A heavy dependency has its own entry.** A heavy library that only
  some blocks need, such as the one of a collaborative editor, and that the package
  does not have yet, is an optional peer. The blocks that need it have an entry
  apart, so an app without it never resolves it. A light one, such as a form
  library, is a common dependency.

## 7. Files and stories

- **`BLOCK-18` One folder, one block.** The folder has the main file, the
  `index` with the public names and what only this block uses.
- **`BLOCK-19` Shared code sits at the lowest common folder.** Blocks of one
  group share in the `shared` folder of the group; groups of one category, in
  that of the category. Code two categories need becomes a pattern, or a helper
  when it draws nothing.
- **`BLOCK-20` One page per group, one visible story per block.** The groups that
  `BLOCK-05` puts on one page share it: `Records / Record Dialog` has
  `RecordDialogTasks1` and `RecordDialogLeads1`. Each
  group keeps its story file. A block has no test: no story of a state or a
  behavior, no `play` and no unit test that renders it. It shows patterns at work,
  and its patterns prove those. A behavior no pattern proves is missing from the
  pattern, or belongs to the app. A story of a layout stays out of the sidebar.
- **`BLOCK-21` A block enters or leaves whole.** Its catalog
  entry, story, composition graph and public names change together. A renamed or
  split item answers its old name with the new one: the CLI for a copied block, the
  migration guide for a published one.

## 8. Exceptions

- **`BLOCK-22` An exception is written down.** It names the block, the rule, the
  reason and the issue or plan phase that removes it. A new block enters with
  none.

## 9. History

### 3.2.2

Section 1 says which rules apply only to a block that still has a component, and points
to the foundations of the other two layers. No rule changed meaning (owner, 2027-01-01).

### 3.2.1

`Content Editor` is `Editor`, so the example of a group in full words is
`Customer Conversation` (owner, 2027-01-01).

### 3.2.0

`BLOCK-27` takes `dashboard` out of the layouts and makes it one group, in place of a
group per subject, and `BLOCK-23` says that the story of a whole page mounts
the `AppShell` (owner, 2026-12-31).

### 3.1.0

`BLOCK-23` lets a story of `marketing/hero` mount the `Navbar` above its
section (owner, 2026-12-31).
`BLOCK-31` says how an e-mail is drawn: with React Email. `BLOCK-05` also shortens
`<subject>-email`, by the new category Emails (owner, 2026-12-31).

### 3.0.0

`BLOCK-32` added: a block is a reference read in Storybook, and its
delivery as a component ends group by group. The rules on the folder, the catalog
entry, the contract and the public API hold for a block that still has a component.

### 2.17.0

`BLOCK-31` added, `BLOCK-15` covers the primitives, and `BLOCK-28` names the check
between two fields and the clock, and leaves the length of a bar and the color of a
negative number to the library (owner, 2026-12-31). `BLOCK-20` also covers unit
tests: a block has none (owner, 2026-12-31).

### 2.16.0

`BLOCK-06` puts the name of a page of one record in the singular (owner,
2026-12-30).

### 2.15.5

`BLOCK-24` names the index of a group of Application too.

### 2.15.4

`BLOCK-24` gives Dashboards and Widgets one index each, as Data.

### 2.15.3

`BLOCK-24` gives Data one index, with the groups already published.

### 2.15.2

`BLOCK-24` names the index of a group of AI Agents too.

### 2.15.1

`BLOCK-24` names the index of a group of Data.

### 2.15.0

A block may be a dependency: the table of section 1, `BLOCK-16`,
`BLOCK-21` and `BLOCK-24` follow, and `BLOCK-29` and `BLOCK-30` are new.

### 2.14.0

`BLOCK-05` puts the dialogs of a record on one page, the pages of a
record on another and its properties on a third, as it did with the record groups,
and `BLOCK-20` follows.
The example of a group in full words is `Content Editor`.
Each kind of record has an index (`BLOCK-24`).

### 2.13.0

A category may have an index (`BLOCK-24`), which `BLOCK-03` allows to
name its blocks.

### 2.12.0

`BLOCK-05` shortens `<subject>-summary` in place of `<subject>-stats`,
and `BLOCK-27` also names the summary among the layouts: `finance-summary`.

### 2.11.0

`BLOCK-05` puts every `record-group-<subject>` group on one page, `Record Group`
(owner, 2026-12-29).

### 2.10.0

`BLOCK-28` added: a block receives ready values and holds no
business rule.

### 2.9.0

`BLOCK-05` also shortens the page of a row of stats to its subject,
and `BLOCK-27` names the stats among the layouts: `finance-stats`, not `stats`.

### 2.8.1

The example of `BLOCK-20` follows the catalog: `RecordSingleLeads1` became
`RecordSingleCrm1`, so the example is the page of `Tasks`.

### 2.8.0

`BLOCK-05` also shortens `record-single-<subject>`, the page of one record, to its
subject, so it joins the page its subject already has.

### 2.7.1

The examples follow the catalog: `Tasks1` left it, so the model is `Team1` and
`Team2`.

### 2.7.0

`BLOCK-20` no longer lets a block have a story of a state or a
behavior, nor a `play`.

### 2.6.0

`BLOCK-05` also shortens the page of a widget and of a settings
screen to its subject.

### 2.5.0

`BLOCK-05` also shortens the page of the properties of a record, and
`BLOCK-20` lets the groups of one subject share a page.

### 2.4.0

`BLOCK-05` also shortens the page of a dashboard to its subject,
and `BLOCK-27` names the dashboard among the layouts: `finance-dashboard`, not
`dashboard`.

### 2.3.0

`BLOCK-05` shortens the sidebar page of a record dialog to its subject.

### 2.2.1

`BLOCK-27` names the timeline among the layouts.

### 2.2.0

`BLOCK-27` also refuses a state.

### 2.1.0

`BLOCK-27` added: a layout is never a group.

### 2.0.0

One address per block. `BLOCK-05` and `BLOCK-06` change meaning:
the group is the name without its number, and the table of prefixes ends.
`BLOCK-24` (three levels), `BLOCK-25` (categories and domains) and `BLOCK-26`
(title and description) are new. `BLOCK-09`, `BLOCK-19`, `BLOCK-20` and
`BLOCK-21` follow them.

### 1.2.0

`BLOCK-23` says the app layout, not the page, owns the frame.

### 1.1.0

`BLOCK-23` added: a block has no part of the frame.

### 1.0.0

First version: what a block is, its name, its number, its contract, what the
consumer changes, its files and its exceptions.
