# Record properties pattern

`RecordProperties` lists the label and value rows of one record from a schema built with `defineRecordProperties` (`properties`): each row is a `RecordGroupRow` whose value is the display of the property's `kind` (`RecordPropertyValue`) or the consumer's `render` for that id. It is controlled: the consumer passes `value` and receives the whole next value through `onValueChange`; the pattern never fetches or persists. It became a pattern on 2026-12-06 at the owner's request, replacing the blocks that held it; the domain blocks now only pass a domain schema to it.

## Map

| Folder | Holds |
| --- | --- |
| `core.ts` | the prop types, generic over the schema |
| `composition/record-properties/` | `RecordProperties` and its barrel |
| `hooks/` | `useRecordPropertyRows`: one row per property of the schema, the label icon resolved by name, `loading` per row, server `options`, the `render` override and the change handler |
| `lib/` | the default English labels, `badgeHasIcon` and the grid classes |

Import direction: `composition/` → `hooks/`, `lib/` and `core.ts`. The pattern imports `RecordGroupRow` from `record-group` and `RecordPropertyValue`, `PersonPropertyOption` and the schema contract from `properties`, all by file path, so the registry ships those files with the item.

## Dependents

- `packages/patterns/src/index.ts` re-exports `record-properties/index`; `packages/registry/src/manifest.ts` maps the item `record-properties` to this folder and `scripts/test-patterns.ts` lists it.
- Blocks import files of this pattern by path; which ones is in `packages/blocks/src/AGENTS.md`, Dependents.
- The record pages (`packages/blocks/src/records/record-single-*`) mount it, and so do its own stories and the `SingleShell` ones, over the schema of `apps/storybook/src/patterns/record-properties/fixtures/task-properties.tsx`.

## Invariants

- A property with `hideEmpty` has no row while its value is empty (`isRecordPropertyFilled`: zero is a value). It is in the schema, so a schema of the app decides it (owner, 2026-12-29).
- The grid is one column of label and value pairs, two from the `@lg` container (512px) up. Every row is a subgrid of its pair, so each label column takes the width of its longest label (`fit-content(9rem)`), at most 144px, and every value of that column starts at the same X, 16px after that label. A label past 144px truncates. Asked by the owner on 2026-12-06: a fixed 112px column left short labels far from their values, and an 80px minimum did the same to a column of short labels (31px from "Status" to its value against 16px in the other column), so the column has no minimum.
- Spacing scale: 8px between the label icon and its text (from `record-group`), 16px from the longest label to the value column, 32px between the two pairs, 32px row height. The row gap equals the grid gap (`gap-x-4`), and the 32px between the two pairs is an empty `0` track between them (16px on each side), with the second pair placed by `@lg:even:col-start-4`. A row gap smaller than the grid gap was rejected: a subgrid gives half of the difference to its edge items, so the label grew past its track and touched its value (measured 2026-12-06: a 105px label on a 91px track).
- The label width comes from the container (`w-auto` and `max-w-36` on `[data-slot=record-group-row-label]`), not from `record-group`: its `start` label stays `w-28` everywhere else.
- `labelIcons` (default `true`) puts each property's icon on its label. A `plain` row with a label icon hides the icon of its value through `RecordGroupRow`; a `badge` row takes the label icon only when the badge has none (`badgeHasIcon`: a `select` whose options carry no icon or appearance, `tags`, `people`, `text`), and its pending skeleton takes the badge height.
- `render` maps over `S['properties'][number]['id']` and not `RecordPropertyIdOf<S>`: through the conditional type an inline function gets no parameter types. The contract test of `render` has no annotation, so `bun run typecheck` proves it.
- A loading value is an `output` with `aria-busy` named by `labels.loadingValue`; the only default text is English.

## Styling

| Attribute | Where |
| --- | --- |
| `data-slot="record-properties"` | the root `fieldset` |
| `data-variant` | the root, `plain` or `badge` |
| `data-slot="record-properties-pending"` | the skeleton `output` of a loading value |

- The descendant selectors on `record-group-row-label` override a pattern class, not a COSS one.

## Verify

```bash
bun run test:scope record-properties
bun fmt --check packages/patterns/src/record-properties apps/storybook/src/patterns/record-properties && bun lint --no-script packages/patterns/src/record-properties apps/storybook/src/patterns/record-properties
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/record-properties
```

What a prop gives with no event is a test in `composition/record-properties/record-properties.test.tsx`; the alignment of the label column is in `measures.stories.tsx`, hidden from the sidebar.

## Pointers

- Schema contract: `.specs/record-properties-schema/design.md` and `packages/patterns/src/properties/AGENTS.md`.
- Row alignment: `packages/patterns/src/record-group/AGENTS.md`.
