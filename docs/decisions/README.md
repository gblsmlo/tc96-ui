# Decisions

One file per decision that changes how the project is built: a tool adopted
or dropped, a foundation changed, a rule broken on purpose. A decision is
never edited after it is accepted; a later one supersedes it.

- File name: `NNNN-short-title.md`, numbered in order (`0001-use-postgres.md`).
- Start from [_template.md](_template.md).
- A decision that changes a foundation follows
  [README.md § 5](../README.md#5-changing-a-foundation).

| # | Decision | Status | Date |
|---|---|---|---|
| [0001](0001-harness-docs-scope-for-a-ui-library.md) | The harness docs written for a business monorepo stay installed but do not govern this UI library | accepted | 2026-12-21 |
| [0002](0002-no-bdd-and-no-capability-layer.md) | This repo does not adopt BDD or a business capability layer | accepted | 2026-12-21 |
| [0004](0004-tanstack-router-in-template-apps.md) | The template apps use TanStack Router, TanStack Query and MSW | superseded | 2026-12-22 |
| [0005](0005-view-state-in-the-data-flow.md) | The Data Flow foundation covers the view state of a collection | accepted | 2026-12-26 |
| [0006](0006-react-19-3-and-a-peer-range.md) | The repository runs on React 19.3.0 and `@tc96/ui` accepts React `^19.1.1` | accepted | 2026-12-27 |
