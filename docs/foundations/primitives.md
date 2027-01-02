---
title: Primitives
kind: foundation
version: 1.0.0
description: "What a primitive is, what it owns, how it varies and what it may import, with the PRIMITIVE-* rules. Read before adding or changing a component of packages/primitives, and before giving a component a new look."
origin: tc96-ui
local-changes: []
defines: PRIMITIVE
rules: [PATTERN, BLOCK]
aliases:
  - primitives layer
  - ui layer
---
# Primitives

## Contents

1. What a primitive is
2. What it owns
3. Contract
4. Commands
5. History

The three layers of the interface, each one built with those before it:

| Layer | Answers | Example | Foundation |
|---|---|---|---|
| Primitive | "what is this single piece" | `Button`, `Stack`, `Text` | this document |
| Pattern | "how does this piece of product work", for any entity | `Collection`, `CalendarView` | [patterns.md](patterns.md) |
| Block | "show me this entity, for this use" | `Tasks2` | [blocks.md](blocks.md) |

## 1. What a primitive is

A primitive is one piece of interface with its parts: a button, a field, a menu, a
text, a column. It does one thing, and any screen may use it.

- **`PRIMITIVE-01` One piece.** A primitive does one thing and says nothing about the
  screen it is on. Pieces joined to do a job of the product, such as listing records
  or editing one, are a pattern (`PATTERN-01`). Size does not decide: a `Sidebar` has
  many parts and is a primitive.
- **`PRIMITIVE-02` No domain.** A primitive knows no entity, no business rule and no
  product text. The one shared vocabulary is that of status, priority and properties,
  with its icons and tones, in `packages/primitives/src/lib/vocabulary.ts`, so every
  screen draws the same status the same way.

## 2. What it owns

- **`PRIMITIVE-03` It owns the look.** Color, radius, border, shadow, height and focus
  ring are decided here and read from the tokens of the theme
  ([TOKENS.md](../TOKENS.md)). Patterns, blocks and apps place a primitive and never
  restyle it (`PATTERN-10`, `BLOCK-15`).
- **`PRIMITIVE-04` A new look is an option.** When a screen needs a look the primitive
  does not have, the primitive gains a value of `variant`, `size` or another closed
  prop. It is never written as a class by who uses it.
- **`PRIMITIVE-05` It owns the base of accessibility.** The role, the keyboard, the
  focus and the contrast of the piece are right here, for the target of
  [accessibility.md](accessibility.md), so no one above repeats them.

A piece with the wrong look or the wrong keyboard is fixed in the primitive, and the
app gets the fix when it updates `@tc96/ui`.

## 3. Contract

- **`PRIMITIVE-06` A dependency, never a copy.** The app imports a primitive from
  `@tc96/ui` and never copies or edits it. Its exports and its options are public API:
  removing one is a breaking change.
- **`PRIMITIVE-07` Code of this repository.** Some primitives began as a copy of COSS.
  They are edited here like any other, and nothing is brought from COSS anymore: a new
  primitive is written here. Each one is listed with its origin in
  `packages/primitives/ui.manifest.json`, and `bun run ui-registry:check` fails when the
  list and the folder disagree.
- **`PRIMITIVE-08` Open to composition.** `render` swaps the element where that makes
  sense, such as a button that is a link, and `className` only places the piece.
- **`PRIMITIVE-09` No data.** It keeps only the state of the interaction, such as an
  open menu. It never fetches, stores, or reads a route or a session.
- **`PRIMITIVE-10` Every text can be replaced.** A visible or announced text it brings is
  in English by default, from `packages/locales`. The app changes the language with
  `LocaleProvider`, or one text with a prop.
- **`PRIMITIVE-11` It imports only what is below it.** `utils`, `core`, the English of
  `locales` and other primitives, never a pattern or a block. `bun run lint:ci` checks it.
- **`PRIMITIVE-12` It proves itself.** Its variants, sizes, states and behaviors have
  their own stories and tests. Who uses it does not test it again.

## 4. Commands

| Run | To |
|---|---|
| `bun run ui-registry:check` | check that the folder and the manifest list the same files (`PRIMITIVE-07`) |
| `bun run test:primitives` | run the unit tests of the layer (`PRIMITIVE-12`) |
| `bun run test:primitive <name>` | check the format, the lint and the stories of one primitive, such as `button` (`PRIMITIVE-12`) |
| `bun run test:primitive <name> --dark` | the same, with the stories in the dark theme |

## 5. History

### 1.0.0

First version: what a primitive is, what it owns and its contract (owner, 2027-01-01).
