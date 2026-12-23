---
title: Blocks
kind: foundation
version: 1.2.0
description: "What a block is, how it is named, when a new number is born, what it promises and what a consumer may change, with the BLOCK-* rules. Read before adding, renaming, splitting or reviewing a block."
origin: tc96-ui
local-changes: []
defines: BLOCK
aliases:
  - block naming
  - block catalog
---
# Blocks

## Contents

1. What a block is
2. Name
3. When a new number is born
4. Contract
5. What the consumer changes
6. Files and stories
7. Exceptions
8. History

The model is `Tasks1` and `Tasks2`: the same entity, two use cases, two
numbers. `Tasks1` is a flat list of tasks; `Tasks2` has sub-tasks. Both share
their cells and vocabulary.

## 1. What a block is

A block answers "show me this entity, for this use". A pattern answers "how
does this piece work", and has no entity.

| Piece | Has an entity and content | Delivered as | Example |
|---|---|---|---|
| Primitive | no | dependency | `Button` |
| Pattern | no | dependency | `Collection` |
| Block | yes | source, copied | `Tasks1` |

- **`BLOCK-01` One use case.** A block renders one entity for one use, with its
  real fields, texts and actions.
- **`BLOCK-02` A frame is not a block.** A component whose only job is to place
  the consumer's content in empty regions, such as an app shell or a page
  layout made of slots, never enters the catalog.
- **`BLOCK-03` Blocks do not import blocks.** Code two blocks need follows
  `BLOCK-19`. Items that are useful together are declared as companions of the
  item, never imported.
- **`BLOCK-04` Patterns and primitives are a dependency.** A block imports them
  by name from the published package. A copy of one inside a block is never
  accepted.
- **`BLOCK-23` No part of the frame inside a block.** A block brings no navbar,
  sidebar, breadcrumb or other part of an app shell, and has no slot for one.
  They belong to the layout of the app that holds the page. A control that acts on the
  content of the block stays in it, in a toolbar beside that content.

## 2. Name

A name is an optional prefix, an entity and a number: `Tasks1`,
`RecordDialogTasks1`.

- **`BLOCK-05` The entity is the word of the catalog.** The name uses the same
  word a person reads in the catalog sidebar, in the same singular or plural:
  the `Tasks` page holds `Tasks1`, the `Documents` page holds `Documents1`. An
  acronym counts as a word: `Crm1`.
- **`BLOCK-06` The prefix is the group.** A group whose blocks repeat entities
  of another group puts its name first: `RecordDialogTasks1`, never
  `TasksRecordDialog1`. The prefix of each group is registered once and applies
  to all of its blocks.
- **`BLOCK-07` Always a number.** The number starts at 1, also when the entity
  has one block. A name never describes a variation (`TasksTable`,
  `StatsFinance`) in place of the number.
- **`BLOCK-08` A number is permanent.** A new block takes the next number of its
  entity. A published number is never reused, and a gap is never closed.
- **`BLOCK-09` One name in every place.** The forms below come from the same
  name, and no other form exists.

| Place | Form | `Tasks1` | With a prefix |
|---|---|---|---|
| Component | PascalCase | `Tasks1` | `RecordDialogTasks1` |
| Props type | component + `Props` | `Tasks1Props` | `RecordDialogTasks1Props` |
| Definition, parts or schema it exports | camelCase + role | `tasks1Definition` | `recordDialogTasks1Schema` |
| Registry item | kebab-case | `tasks-1` | `record-dialog-tasks-1` |
| Folder and main file | the item | `tasks/tasks-1/tasks-1` | `record-dialog/tasks/record-dialog-tasks-1/record-dialog-tasks-1` |
| Story | the component | `Tasks1` | `RecordDialogTasks1` |

## 3. When a new number is born

- **`BLOCK-10` A number is a use case.** A new number exists only when a person
  would choose between the two blocks by what they are for: other records,
  other fields or another flow.
- **`BLOCK-11` No prop switches the use case.** A prop such as `context` or
  `variant` that changes the records or the actions of a block is a set of
  numbers written as one block, and is split.

| The difference is | Then |
|---|---|
| other records: receivables instead of entries | new number |
| another flow: tasks with sub-tasks | new number |
| list, kanban or table of the same records | same block, layout state |
| loading, error or empty | same block, state |
| density, order, hidden column | same block, state or definition |
| texts, language, tenant data | same block, props |
| a look the pattern does not have | change in the pattern |

## 4. Contract

- **`BLOCK-12` Controlled.** Data comes in by props and every gesture goes out
  by a callback. A block never fetches, stores, reads a session or a route, or
  sets a theme.
- **`BLOCK-13` States in a fixed order.** A block that shows loaded data takes
  `pending`, `error` and `onRetry`, and shows loading first, then error, then
  empty, then the data.
- **`BLOCK-14` The consumer chooses the language.** Each visible or announced
  text can be replaced through a prop, the definition or the schema. A text the
  block brings by default is in English.
- **`BLOCK-15` The look belongs to the pattern.** A block uses the props a
  pattern declares and never restyles its parts. A missing option is added to
  the pattern.

## 5. What the consumer changes

The copy belongs to the consumer. The dependency belongs to the library, which
is how a fix reaches every app.

- **`BLOCK-16` Three ways to change a pattern's props, in this order.**
  1. The props of the block.
  2. The definition or the schema the block accepts, when it has one.
  3. The copied file: the props the block passes to the pattern.
- **`BLOCK-17` The call to the pattern is easy to find.** The main file of a
  block mounts its patterns directly, so the third way is an edit in one file.

## 6. Files and stories

- **`BLOCK-18` One folder, one block.** The folder has the main file, the
  `index` with the public names and what only this block uses.
- **`BLOCK-19` Shared code sits at the lowest common folder.** Blocks of one
  entity share in the `shared` folder of the entity; blocks of one group, in
  that of the group. Code two groups need becomes a pattern, or a helper when
  it draws nothing.
- **`BLOCK-20` One page per entity, one visible story per block.** Stories of a
  layout, a state or a behavior stay out of the sidebar.
- **`BLOCK-21` A block enters or leaves whole.** Its registry item, story,
  composition graph, public names and catalog row change together. A renamed or
  split item answers its old name with the new one.

## 7. Exceptions

- **`BLOCK-22` An exception is written down.** It names the block, the rule, the
  reason and the issue or plan phase that removes it. A new block enters with
  none.

## 8. History

### 1.2.0

`BLOCK-23` says the app layout, not the page, owns the frame.

### 1.1.0

`BLOCK-23` added: a block has no part of the frame.

### 1.0.0

First version: what a block is, its name, its number, its contract, what the
consumer changes, its files and its exceptions.
