---
name: primitive-audit
description: Audits one component of packages/primitives against the PRIMITIVE-* rules, read-only, and returns findings with file:line. Use when someone says "audit the Button", "review this primitive", "is this component right" or "check the accessibility of Tabs". Not for its stories and tests (primitive-test-audit), a pattern or a block (block-catalog), or fixing what it finds.
---

# Audit a primitive

The rules are in `docs/foundations/primitives.md`. This skill is the order to check
them in. Change no file.

## Steps

1. **Read** the foundation, the component, its `AGENTS.md` when it has one, and its
   stories. `git log --oneline -5 -- <file>` says why a strange line is there.
2. **Run** `bun run ui-registry:check`.
3. **Answer each question**, with the line that proves it:

   | Question | Rule |
   |---|---|
   | Does it do one thing, with no entity, business rule or product text? | `PRIMITIVE-01`, `PRIMITIVE-02` |
   | Do its colors, radius and shadow come from tokens, and is each look a closed option? | `PRIMITIVE-03`, `PRIMITIVE-04` |
   | Does it have the right role and name, and answer the keyboard? | `PRIMITIVE-05` |
   | Does `render` keep the behavior, and leave out what only the default element takes? | `PRIMITIVE-08` |
   | Does it fetch, store, or read a route or a session? | `PRIMITIVE-09` |
   | Is there a visible or announced text nobody can replace? | `PRIMITIVE-10` |
   | Does it import a pattern or a block? | `PRIMITIVE-11` |

4. **Look at it** in the browser, in Storybook: light, dark, and with forced colors
   (`newPage({ forcedColors: 'active' })` in Playwright). Press Tab: the focused one
   looks different from the others in all three. Reuse the Storybook that is open.
5. **Check each finding** by opening the line again. What was not seen or read is a
   doubt, not a finding.

## Report

Most severe first: what a person cannot use, then a broken rule, then the rest.

```
Scope: <component>
1. PRIMITIVE-nn · <file>:<line>
   <what is wrong, and who notices it>
   <the change that solves it>
Doubts: <one line each, or none>
Not checked: <what and why, or nothing>
```
