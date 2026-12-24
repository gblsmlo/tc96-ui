# FlowCard

Not a pattern: the structural card of the `flow` family, built like `KanbanCard`. It has no content props and keeps no state: the consumer fills each slot and passes `selected`. The root barrel re-exports `index.ts`, so the registry ships this folder only with the items whose files import it.

## Dependents

Imported by path: `flow/canvas/components/flow-step-node.tsx`, `flow/canvas/components/flow-step-icon.tsx` and `flow/step-library/composition/flow-run-card/flow-run-card.tsx`.

## Invariants

- The root is an `article` that keeps `data-slot="card"`, so the theme radius applies; do not pass another `data-slot` to it.
- `FlowCardHeader` holds `FlowCardMedia`, `FlowCardHeading` (with `FlowCardTitle` and `FlowCardDescription`) and `FlowCardAction`; `FlowCardBody` and `FlowCardFooter` follow.
- Paddings, type sizes and the selection ring are the `KanbanCard` ones.
- It never imports a pattern.

## Verify

```bash
bun test --isolate packages/patterns/src/flow-card/
bun run typecheck && bun run public-api:check
```

The stories are in `apps/storybook/src/patterns/flow/card/` (`Patterns/Flow/Card`).
