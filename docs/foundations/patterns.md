---
title: Patterns
kind: foundation
version: 1.0.0
description: "What a pattern is, what it owns and what stays in a block or in the app, where a fix goes and how it reaches the app, with the PATTERN-* rules. Read before adding or changing a pattern, and before fixing something in a block."
origin: tc96-ui
local-changes: []
defines: PATTERN
rules: [PRIMITIVE, BLOCK]
aliases:
  - pattern layer
  - pattern or block
---
# Patterns

## Contents

1. What a pattern is
2. Pattern, block or app
3. Where a fix goes
4. Contract
5. Example: a calendar
6. History

## 1. What a pattern is

A pattern answers "how does this piece work", for any entity. A block answers
"show me this entity, for this use" ([blocks.md](blocks.md)). A pattern is code
the app imports; a block is an example the app reads. Both are built with
primitives, the single pieces of [primitives.md](primitives.md).

| | Pattern | Block |
|---|---|---|
| Holds | layout, behavior, states, keyboard, accessibility | the fields, texts, icons, actions and sample data of one use case |
| Delivered as | a dependency, `@tc96/ui` | a story that mounts patterns (`BLOCK-32`) |
| A correction reaches the app | when it updates the package | only when somebody changes the app too |
| Tests | its own | none (`BLOCK-20`) |

- **`PATTERN-01` It owns how the piece works.** Everything that is the same for
  any entity is in the pattern: the layout, the gestures, the keyboard, the
  accessibility, the loading and empty states, and the arithmetic of the piece
  itself, such as the days of a week on a calendar.
- **`PATTERN-02` No domain.** A pattern has no entity, no business rule, no
  product text and no sample data, and no prop, slot or default made for one
  block. Changing the entity on the screen never changes the pattern.

## 2. Pattern, block or app

- **`PATTERN-03` The other entity decides.** Code that would serve a screen of
  another entity unchanged belongs to a pattern. Code that names the fields, the
  texts or the actions of one entity belongs to the block. Code that reads data, a
  route, a session or a permission, or applies a business rule, belongs to the app.
- **`PATTERN-04` What repeats goes down.** Code with no entity that two blocks
  repeat, or that each app would write again to build the screen, becomes a part of
  the pattern. It is never left in a story for the app to copy, because a copy gets
  no correction.
- **`PATTERN-05` In doubt, it stays in the story.** When it is not clear that
  another entity would use the piece, it stays in the block until a second use
  appears. A part of a story can become a pattern at any time; an export leaves the
  package only with a breaking change.

## 3. Where a fix goes

- **`PATTERN-06` One fix, in the layer that owns it.** What is wrong for any entity
  is fixed in the pattern, and only there. A block or an app never works around a
  defect of a pattern: a workaround that exists leaves in the same change as the fix,
  or, in an app, when it updates the package.

| What is wrong | Fix it in | How the app gets it |
|---|---|---|
| it would be wrong with another entity too | the pattern | updates `@tc96/ui` |
| the color, border or radius of a single component | the primitive | updates `@tc96/ui` |
| a field, a text or the composition of the use case | the story of the block | changes its own screen |
| the data, a permission, a business rule | the app | it is already there |

A fix that has to be written in two layers shows that code is in the wrong one:
apply `PATTERN-04`.

## 4. Contract

- **`PATTERN-07` A dependency, never a copy.** The app imports a pattern from
  `@tc96/ui` and never copies or edits it. Its exports are public API: removing or
  changing one is a breaking change.
- **`PATTERN-08` Controlled.** Data comes in by props and every gesture goes out by a
  callback. A pattern never fetches or reads a route or a session, and saves
  something in the browser only under a key the app passes, as `storageKey` of
  `ActionBar`. State that only serves the interaction, such as an open menu, may
  stay inside it.
- **`PATTERN-09` It varies by props, slots and parts.** A prop changes the look or the
  behavior of the piece. A new arrangement of a screen is composed from the parts, not
  asked for with one more prop for each case.
- **`PATTERN-10` The look comes from the primitives.** A pattern has no CSS file and
  creates no token. A color, radius, border or shadow that is missing is added to the
  primitive (`PRIMITIVE-04`). On a primitive, a pattern passes only classes that:
  - place or size it: `flex`, `gap-*`, `w-*`, `h-*`, `p-*`, position;
  - set the type: `text-sm`, `font-medium`, `truncate`;
  - turn off what it brings: `bg-transparent`, `shadow-none`, `border-0`, `rounded-none`;
  - show or hide it: `opacity-0`, `opacity-100`;
  - give a `Skeleton` the shape of what it stands for.
- **`PATTERN-11` Every text can be replaced.** The default is in English, from
  `packages/locales`, and the app changes the language with `LocaleProvider` or one
  text with a prop.
- **`PATTERN-12` It imports only what is below it.** Primitives, helpers and other
  patterns, never a block. `bun run lint:ci` checks it.
- **`PATTERN-13` It proves itself.** Its behavior, states and measures are tested in
  its own stories and unit tests, because no block tests them.

## 5. Example: a calendar

| Part of an agenda screen | Owner | Rule |
|---|---|---|
| the grid of the day, week and month, dragging, resizing, the loading state, the hour it opens at | pattern | `PATTERN-01` |
| today, previous and next, the title of the period, the day, week and month switch | pattern | `PATTERN-04` |
| the kinds of event with their colors, the columns, the texts, the sample events | block | `PATTERN-03` |
| reading the events, saving a move, who may cancel | app | `PATTERN-03` |

The loading calendar shows why `PATTERN-06` exists. It was decided in three places:
`CalendarView`, a second drawing in `Collection`, and `Calendar1`, which hid the records
while they loaded. The correction left the decision only in `CalendarView`.

## 6. History

### 1.0.0

First version: what a pattern owns, what stays in a block or in the app, and where a
fix goes (owner, 2027-01-01).
