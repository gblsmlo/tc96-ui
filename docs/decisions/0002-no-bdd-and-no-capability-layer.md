# 0002. This repo does not adopt BDD or a business capability layer

Status: accepted · Date: 2026-12-21 · Supersedes: — · Superseded by: —
Audit: tool.bdd, arch.catalog

## Context

This repo is a UI library cut by UI layer (`ARCHITECTURE.md`, `docs/architecture/layer-decision-map.md`). It has no business capabilities. `packages/core` holds shared contracts and helpers.

Acceptance is already proven by bun unit tests (root script `test`), Storybook play tests with axe (`storybook:test`) and the consumer tests (`test:consumer:*`).

On 2026-12-21 the owner decided not to adopt BDD or a capability layer.

## Decision

This repo does not adopt BDD: no cucumber-js, no `.feature` files, no `bdd` script. It does not add business capability packages under `packages/core/<c>`.

## Options considered

| Option | For | Against |
|---|---|---|
| Adopt cucumber over the `.specs` acceptance criteria | The audit `tool.bdd` check can pass | Duplicates the Storybook play tests and the unit tests |
| Add `packages/core/<c>` | The audit `arch.catalog` check has capabilities to list | There are no business capabilities |
| Keep the repo as it is and record the decision (chosen) | No duplicate tests and no empty layer | The audit keeps failing both checks |

## Consequences

- The tc96 audit keeps reporting `tool.bdd` (L3) and `arch.catalog` (L5) as fail. A decision record only settles `decide` and `judge` checks.
- So the audit's cumulative level stays at L2. Every other L3–L6 check is tracked on its own.

## Follow-up

None in this repo. Changing the audit is a tc96-claude matter.
