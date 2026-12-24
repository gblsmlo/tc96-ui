# Flow inspector pattern

A `RecordPreview` (`patterns/record-preview`, used as it is) of a flow step: `FlowInspector` (tabs and footer) and three read renderers for its tabs, `FlowInspectorDetails`, `FlowInspectorStatus` and `FlowInspectorLogs`, all built with the `patterns/record-group` API. The consumer owns `open`, `tab`, the log `filter`, the edit form (passed as `build`) and every action; the pattern never fetches, filters, persists or ships CSS. Decided in [ADR 0006](../../../../../../.specs/adr/0006-flow-family-on-react-flow.md) (D8).

## Map

| Folder | Holds |
| --- | --- |
| `composition/flow-inspector/` | `FlowInspector` and its barrel |
| `composition/flow-inspector-details/`, `-status/`, `-logs/` | the three renderers, each with its barrel |
| `lib/` | `labels.ts` (English defaults) |
| `store/` | `flow-inspector-context.ts`: the merged `labels` for the parts inside a `FlowInspector` |
| `types/` | `FlowInspectorLabels` |
| `core.ts` | React-free surface: `FlowInspectorTab`, `FlowLogEntry`, `FlowLogFilter`, `FlowStepStats`, `flowStepAbandonment`, `formatFlowDuration`, with `core.test.ts` |

Import direction: `composition/` → `lib/`, `store/`, `types/`, `core.ts`; `store/` → `lib/`, `types/`. From other patterns it imports `../canvas/core` (`FlowRunStatus`, `flowStatusTypes`) and, by file path, `RecordPreview`, `RecordGroup`, `RecordGroupRow`, `RecordGroupView` and `patterns/status-badge`; it never imports `@xyflow/react`. Every group has `collapsible={false}`.

## Dependents

- `packages/patterns/src/index.ts` re-exports `flow/inspector/index`.
- `packages/registry/src/manifest.ts` (`patternSources`) and `scripts/test-patterns.ts` list `flow/inspector` for the item `flow-inspector`. The T5 templates (`flow-1`, `flow-2`) mount `FlowInspector` with their own `shared/step-form.tsx` as `build`.

## Invariants

Frame:

- The frame is `RecordPreview`: a modal sheet on the right at every width, closed by its close button, Escape or an outside press, all through `onClose`. `badge` is its description and `children` its footer. A change of the header belongs to `RecordPreview`, not here.

Renderers:

- They render only what they receive: an item with no value and no owner, a group with no data and a missing duration or run id are not drawn. `FlowInspectorStatus` shows `labels.noRunNote` when the status is `not-run`, `idle` or absent and no entry reached the step.
- Abandonment is `(entered - completed) / entered` rounded to a percent, `—` without entries, never negative.
- `FlowInspectorLogs` takes entries already filtered by the consumer, shows the count (`labels.logCount`) and, with no entries, the `Empty`; its action needs both `emptyActionLabel` and `onEmptyAction`. The filter is a COSS `ToggleGroup` with `aria-pressed`, not radios.
- Parts inside a `FlowInspector` take the merged labels from context; outside one they use `defaultFlowInspectorLabels`. A `labels` prop on a part wins over both.

## Styling

| Attribute | Where |
| --- | --- |
| `data-slot="flow-inspector"`, `data-docked` | the `aside`, or the `SheetPopup` (no `data-docked`) |
| `data-slot="flow-inspector-body"`, `flow-inspector-header`, `flow-inspector-footer` | the frame parts |
| `data-slot="flow-inspector-details"`, `flow-inspector-detail` | the list and each pair |
| `data-slot="flow-inspector-status"`, `flow-inspector-status-note` | the status renderer and the note; each group is a `record-group` |
| `data-slot="flow-inspector-logs"`, `flow-inspector-log-list`, `flow-inspector-log-entry` (`data-status`), `flow-inspector-logs-empty` | the logs renderer |

- The tabs are the COSS `SegmentedControl` over the Base UI `Tabs`, as in `RecordPreviewView`. The details, the status groups and the log list are `card` record groups. Colors are theme tokens only: status icons use `--*-foreground` (4.5:1 or more on `background`), never a palette class.
- The `Alert` icon takes `[&>svg]:text-warning-foreground` because COSS `--warning` is 1.99:1 on the light background. The ratios are in `docs/architecture/tc96-ui.md`, section "Patterns: Flow Inspector".
- The owner initials of `AvatarFallback` in `flow-inspector-details` use `text-foreground`, the same fix as the canvas node (`muted-foreground` on `bg-border` is 4,25:1 in the dark theme).

## Verify

```bash
bun test --isolate packages/patterns/src/flow/inspector/
bun fmt --check packages/patterns/src/flow/inspector && bun lint --no-script packages/patterns/src/flow/inspector
bun run typecheck && bun run lint && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/flow/inspector
```

The stories are in `apps/storybook/src/patterns/flow/inspector/` (`Patterns/Flow/Inspector`, one file per group). The `play` functions of `Behaviors` prove the tabs, the close button, Escape and the log filter; `Measures` proves the width. What renders with no event is in `composition/flow-inspector/flow-inspector.test.tsx`, and the pure logic in `core.test.ts`. Each meta fixes the `desktop` viewport as environment so the dock renders; the Sheet stories set `mobile2` through `globals`, not `args`.

## Pointers

- Public API: `index.ts` and the `flow-inspector` entry of `docs/architecture/public-api-exports.json`. Props are in each composition file; labels in `types/index.ts`.
- Decisions: `docs/architecture/tc96-ui.md`, section "Patterns: Flow Inspector".
