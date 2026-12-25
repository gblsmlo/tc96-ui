# Flow step dock pattern

`FlowStepDock` is a bar at the side of a canvas with one trigger per group of step types. A trigger opens the pieces of its group: drag one to the canvas, or click it and then click where it goes. The canvas keeps the whole screen. The consumer passes the groups, the icons and the labels, and receives `onPick`; the pattern keeps only the open group and whether a piece is being dragged.

## Map

| Folder | Holds |
| --- | --- |
| `composition/step-dock/` | `FlowStepDock`: a vertical `Toolbar` of `Popover` triggers, with the pieces (`FlowStepLibraryItem`) in the popup |
| `lib/` | `variants.ts`: the class strings |
| `types/` | the props |
| `core.ts` | the labels and their English default |

## Dependents

- `packages/patterns/src/index.ts` re-exports it; `packages/registry/src/manifest.ts` and `scripts/test-patterns.ts` list the folder. No block uses it.

## Invariants

- `onPick(type)` only reports the click. The consumer keeps the step and passes it to `FlowCanvas` as `placing`, which shows it under the pointer and calls `onStepDrop` where the user clicks.
- A drag needs nothing from the consumer: the piece writes the transfer the canvas reads.
- Render it as a child of `FlowCanvas`, or of any positioned element: it is `absolute`, centered on the start side, and leaves room for the canvas controls. It scrolls when the canvas is short.
- While a piece is dragged its popup is transparent and lets the pointer through, but stays mounted: removing the source of a drag loses its `dragend`.
- After a click on a piece the focus does not go back to the trigger, because the bar of the canvas takes it.
- One tab stop, with the arrows between groups (`Toolbar`). Below `md` a trigger shows its icon only; the name stays for a screen reader.
- No groups, no bar.

## Verify

```bash
bun test --isolate packages/patterns/src/flow/step-dock/
cd apps/storybook && bunx vitest run --project=storybook src/patterns/flow/step-dock
```

The `play` functions of `Patterns/Flow/Step Dock/Behaviors` prove the click, the connection, Shift, Escape and the keyboard. They cannot prove where a real drag lands: check it in a browser with the mouse.
