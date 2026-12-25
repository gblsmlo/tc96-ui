# Flow step library pattern

Two ways to choose a step, for the flow editors. `FlowStepLibrary` is a panel of pieces grouped by `group`: each one is a draggable button that writes the step type to `dataTransfer` on drag start and calls `onAdd` on click, with a filter by group in the header and a footer for the last run (`FlowRunCard`). `FlowStepPicker` is a searchable popup that opens beside the place the step will go. The consumer passes the groups, the icons, the labels and the loading flag, and receives `onAdd`; the pattern never fetches, persists, sorts or runs anything. Its only state is the chosen groups, the layout when `layout` is not passed and the `useId` ids of the descriptions and titles. It ships no CSS: the layout is Tailwind classes over tokens, and `collapsed` keeps the icons only.

## Map

| Folder | Holds |
| --- | --- |
| `composition/step-library/` | `FlowStepLibrary`: the header, `ScrollArea` of groups with `scrollFade`, so a cut group reads as more to scroll, the `Empty` and the skeletons, `children` in the footer |
| `composition/step-library-group/` | `FlowStepLibraryGroup`: a `fieldset` whose `legend` is the group label |
| `composition/step-library-item/` | `FlowStepLibraryItem`: the draggable `button`, the drag payload, the click |
| `composition/step-picker/` | `FlowStepPicker`: `Popover` with the `Command` pattern, controlled by `open`, `anchor` and `onPick` |
| `composition/flow-run-card/` | `FlowRunCard`: a `FlowCard` region with the status `Badge` and the `Progress` |
| `components/` | `step-library-skeleton.tsx`, the loading placeholder, and `step-type-icon.tsx`, the icon the piece, the picker and the dock share |
| `lib/` | `variants.ts`: the class strings and the item `cva` (`collapsed`) |
| `types/` | the props of the components |
| `core.ts` | React-free surface: `FlowStepGroup`, `groupStepTypes`, `matchesStepType`, the label types and their English defaults, with `core.test.ts` |

Import direction: `composition/` → `components/`, `lib/`, `types/`, `core.ts`; `components/` → `lib/`, `core.ts`, `@tc96/ui`, `@tc96/primitives/icon-frame`; the run card and the piece also import `patterns/flow-card`, the picker `patterns/command`, and the panel the header and the filter of `patterns/record-group`, by file path. Imports into the canvas go only to `../../../canvas/core` (or `../canvas/core` from `core.ts`) and only for types, `FLOW_STEP_TRANSFER_TYPE`, `serializeStepTransfer` and `flowStatusTypes`; nothing else from `flow/canvas` and never `@xyflow/react`.

## Dependents

- `flow/step-dock` imports `FlowStepLibraryItem`, `StepTypeGlyph`, `flowStepLibraryItemsVariants` and the type `FlowStepGroup` by file path.
- `packages/registry/src/manifest.ts` lists the folder for the item `flow-step-library`. The item ships `flow/canvas/core.ts` by import, so `d3-hierarchy` comes with it, but no React Flow.
- `packages/patterns/src/index.ts` re-exports `flow/step-library/index`.
- `flow/canvas/core.ts` is the contract of the family. A change there (a new step field, a new transfer shape) changes this pattern and the templates; `parseStepTransfer` is what the canvas drop reads, so keep the two in step.
- The blocks import `FlowStepLibrary`, `FlowStepPicker` and `FlowRunCard` by file path, not through the barrel.

## Invariants

- The item is a `button` named by `type.label` (`aria-label`), `draggable`, with `aria-describedby` for the description. `onDragStart` writes `serializeStepTransfer(type)` under `FLOW_STEP_TRANSFER_TYPE`, the label as `text/plain` and `effectAllowed = 'copy'`. A click calls `onAdd(type)` with the same object; keyboard use goes through the click.
- The header is the one of a record group (owner, 2026-12-24): `RecordGroupHeader` with the title and the number of pieces shown, and `RecordGroupFilter` in its actions, with one field, the group. Before it, a `ToggleGroup` switches between `grid` and `list` (owner, 2026-12-24): `layout` and `onLayoutChange` are a value and callback pair, kept locally from `grid` without a value. The list is one `FlowCard` row per step with the description in sight; the piece, its drag and its name are the same in both. The filter is absent while `loading`, while `collapsed` and with a single group. The panel has no search.
- The search of the picker matches label, description and group, ignoring case and accents (`matchesStepType`).
- `FlowStepPicker` closes only through `onOpenChange` and the consumer: `onPick` does not close it. `place` says in words where the step will go.
- `disabled` disables every item (`disabled` button, not `draggable`); the template passes its `locked` through it.
- Each group is a `fieldset` with a `legend`, so its name is the group label. Groups keep the order of `groups`, and steps keep the order of their group. `groupStepTypes` groups by `group` in order of first appearance.
- `loading` puts `aria-busy` on the section and renders the skeleton instead of the groups; with no groups and no loading it renders `Empty`.
- `FlowRunCard` is a `role="region"` named by `labels.title`. Its progress is `completed / total` rounded, zero when `total` is zero, and its `Progress` is named `<title>: <n>%`. The description is the `note` when there is one, otherwise the `summary` label with `{completed}` and `{total}`.
- `collapsed` hides the title, the filter, the group labels and the item text, but the names stay on the buttons and the groups through `sr-only` and `aria-label`. The panel is 4.25rem wide (`w-17`, `data-collapsed`); the footer is still rendered, so the consumer decides whether to pass one.
- `labels` are English by default; a consumer `labels` object merges with the defaults key by key, and the run card `statuses` merge one level down.

## Styling

| Attribute | Where |
| --- | --- |
| `data-slot="flow-step-library"`, `data-collapsed` | the root `section` |
| `data-slot="flow-step-library-groups"`, `flow-step-library-group`, `flow-step-library-item`, `flow-step-library-footer`, `flow-step-library-skeleton` | the groups container, each group, each item, the footer and the skeleton |
| `data-kind="trigger\|action\|condition"` | each item; the icon is `IconFrame` with the `icons` entry for the type id or the Phosphor icon of its `kind` |
| `data-slot="flow-step-picker-place"` | the line of the picker that says where the step goes |
| `data-slot="flow-run-card"`, `data-status` | the run card, with the run status |

- The run card is a `FlowCard` with its default surface inside the `flow-run-card` wrapper, so the card keeps the theme radius. The status is a `StatusBadge` typed by `flowStatusTypes` of `flow/canvas/core.ts`, as in the canvas.
- Spacing is on a 12px scale, chosen by the owner on 2026-10-24: the panel is `w-80` (`w-17` collapsed) with `border-e`; the header and footer take `p-3` (the footer with `border-t` in place of a `Separator`), the groups `px-3 pb-3` with `gap-4` between groups. The pieces are `FlowCard`s in two columns with `gap-2` (one column with `gap-1.5` in the list), the same surface as a step on the canvas, so they read as something to pick up and not as links. The title, group label, pieces and run card all start 12px from the panel edge.

## Verify

```bash
bun test --isolate packages/patterns/src/flow/step-library/
bun fmt --check packages/patterns/src/flow/step-library apps/storybook/src/patterns/flow/step-library && bun lint --no-script packages/patterns/src/flow/step-library apps/storybook/src/patterns/flow/step-library
cd apps/storybook && bunx vitest run --project=storybook src/patterns/flow/step-library
bun run build:registry
```

The stories are in `apps/storybook/src/patterns/flow/step-library/` (`Patterns/Flow/Step Library`, one file per group). The `play` functions of `Behaviors` prove the click, the drag payload, the filter, the picker by keyboard and the collapsed names. The drag payload story dispatches a `dragstart` with a constructed `DataTransfer`; Chromium keeps `effectAllowed` at `none` on a constructed one, so the story spies the setter. What renders with no event (groups, loading, empty, labels, footer, run card) is in `composition/step-library/step-library.test.tsx`, and the pure logic in `core.test.ts`.

## Pointers

- Public API: `index.ts` and the `flow-step-library` entry of `docs/architecture/public-api-exports.json`.
- Decisions: `docs/architecture/tc96-ui.md`, section "Patterns: Flow Step Library"; contrast audit: `docs/accessibility.md`.
- The family decisions: `.specs/adr/0006-flow-family-on-react-flow.md` (D2, D7, D10) and `.specs/flow-editors/user-experience.md` §2 and §4.
