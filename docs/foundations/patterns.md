---
title: Patterns
kind: foundation
version: 1.0.1
description: "What a pattern is, what it owns, where a piece of code and a fix go, and its contract, with the PATTERN-* rules. Read before adding or changing a pattern, and before fixing something in a block."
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
2. What it owns
3. Contract
4. Commands
5. History

The three layers of the interface are in [primitives.md](primitives.md).

## 1. What a pattern is

A pattern is a piece of product that works the same for any entity: a collection, a
calendar, a record dialog. It is built with primitives, and a block shows it at work
with one entity ([blocks.md](blocks.md)).

- **`PATTERN-01` It owns how the piece works.** Everything that is the same for any
  entity is here: the layout, the gestures, the keyboard, the accessibility, the
  loading and empty states, and the arithmetic of the piece itself, such as the days
  of a week on a calendar.
- **`PATTERN-02` No domain.** A pattern has no entity, no business rule, no product
  text and no sample data, and no prop, slot or default made for one block. Changing
  the entity on the screen never changes the pattern.

## 2. What it owns

- **`PATTERN-03` The other entity decides.** Code that would serve a screen of another
  entity unchanged belongs to a pattern. Code that names the fields, the texts or the
  actions of one entity belongs to the block. Code that reads data, a route, a session
  or a permission, or applies a business rule, belongs to the app.
- **`PATTERN-04` What repeats goes down.** Code with no entity that two blocks repeat,
  or that each app would write again, becomes a part of the pattern. Left in a story,
  it is copied, and a copy gets no correction.
- **`PATTERN-05` In doubt, it stays in the story.** A piece waits in the block until a
  second use appears. It can become a pattern at any time; an export leaves the package
  only with a breaking change.
- **`PATTERN-06` One fix, in the layer that owns it.** What is wrong for any entity is
  fixed in the pattern, and only there. A block or an app never works around a defect of
  a pattern: a workaround that exists leaves in the same change as the fix, or, in an
  app, when it updates `@tc96/ui`. A fix that has to be written in two layers shows that
  code is in the wrong one.

## 3. Contract

- **`PATTERN-07` A dependency, never a copy.** The app imports a pattern from
  `@tc96/ui` and never copies or edits it. Its exports are public API: removing or
  changing one is a breaking change.
- **`PATTERN-08` Controlled.** Data comes in by props and every gesture goes out by a
  callback. A pattern never fetches or reads a route or a session, and saves in the
  browser only under a key the app passes. State that only serves the interaction, such
  as an open menu, may stay inside it.
- **`PATTERN-09` It varies by props, slots and parts.** A prop changes the look or the
  behavior of the piece. A new arrangement of a screen is composed from the parts, not
  asked for with one more prop for each case.
- **`PATTERN-10` The look comes from the primitives.** A pattern has no CSS file and
  creates no token. A color, radius, border or shadow that is missing is added to the
  primitive (`PRIMITIVE-04`). On a primitive, a pattern passes only classes that place
  or size it, set its type (`text-sm`, `truncate`), turn off what it brings
  (`shadow-none`, `border-0`), show or hide it, or give a `Skeleton` its shape.
- **`PATTERN-11` Every text can be replaced.** The default is in English, from
  `packages/locales`. The app changes the language with `LocaleProvider`, or one text
  with a prop.
- **`PATTERN-12` It imports only what is below it.** Primitives, helpers and other
  patterns, never a block. `bun run lint:ci` checks it.
- **`PATTERN-13` It proves itself.** Its behavior, states and measures are tested in its
  own stories and unit tests, because no block tests them (`BLOCK-20`).

## 4. Commands

| Run | To |
|---|---|
| `bun run test:patterns` | run the unit tests of the layer (`PATTERN-13`) |
| `bun run test:scope <pattern>` | check the format, the lint, the unit tests and the stories of one pattern, such as `collection` (`PATTERN-13`) |
| `bun run public-api:check` | check that no public export left or changed without being recorded; needs `bun run ui:build` first (`PATTERN-07`) |

## 5. History

### 1.0.1

Shorter, in the shape of [primitives.md](primitives.md). The comparison with a block, the
table of fixes and the calendar example left. No rule changed meaning (owner, 2027-01-02).

### 1.0.0

First version: what a pattern owns, what stays in a block or in the app, and where a
fix goes (owner, 2027-01-01).
