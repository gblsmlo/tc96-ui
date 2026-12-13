# Record properties pattern

`RecordProperties` lists the label and value rows of one record from a schema built with `defineRecordProperties` (`properties`): each row is a `RecordGroupRow` whose value is the display of the property's `kind` (`RecordPropertyValue`) or the consumer's `render` for that id. It is controlled: the consumer passes `value` and receives the whole next value through `onValueChange`; the pattern never fetches or persists. It became a pattern on 2026-12-06 at the owner's request, replacing the blocks `RecordProperties1` to `RecordProperties3`; the blocks under `blocks/application/record-properties/<domain>/` now only pass a domain schema to it.

## Map

| Folder | Holds |
| --- | --- |
| `core.ts` | the prop types, generic over the schema |
| `composition/record-properties/` | `RecordProperties` and its barrel |
| `hooks/` | `useRecordPropertyRows`: the `visible` rows in order, the label icon resolved by name, `loading` per row, server `options`, the `render` override and the change handler |
| `lib/` | the default English labels, `badgeHasIcon` and the grid classes |

Import direction: `composition/` → `hooks/`, `lib/` and `core.ts`. The pattern imports `RecordGroupRow` from `record-group` and `RecordPropertyValue`, `PersonPropertyOption` and the schema contract from `properties`, all by file path, so the registry ships those files with the item.

## Dependents

- `packages/ui/src/patterns/index.ts` re-exports `record-properties/index`; `packages/registry/src/manifest.ts` maps the item `record-properties` to this folder and `scripts/test-patterns.ts` lists it.
- The six domain blocks (`packages/ui/src/blocks/application/record-properties/<domain>/<domain>-record-properties.tsx`) import `composition/record-properties/record-properties` by file path and the types from `core`.
- `apps/storybook/src/blocks/application/layout/fixtures/single-page.tsx` mounts it in the `Single Shell` story.

## Invariants

- The grid is one column of label and value pairs, two from the `@lg` container (512px) up. Every row is a subgrid of its pair, so each label column takes the width of its longest label (`fit-content(9rem)`), at most 144px, and every value of that column starts at the same X, 16px after that label. A label past 144px truncates. Asked by the owner on 2026-12-06: a fixed 112px column left short labels far from their values, and an 80px minimum did the same to a column of short labels (31px from "Status" to its value against 16px in the other column), so the column has no minimum.
- Spacing scale: 8px between the label icon and its text (from `record-group`), 16px from the longest label to the value column, 32px between the two pairs, 32px row height. The row gap equals the grid gap (`gap-x-4`), and the 32px between the two pairs is an empty `0` track between them (16px on each side), with the second pair placed by `@lg:even:col-start-4`. A row gap smaller than the grid gap was rejected: a subgrid gives half of the difference to its edge items, so the label grew past its track and touched its value (measured 2026-12-06: a 105px label on a 91px track).
- The label width comes from the container (`w-auto` and `max-w-36` on `[data-slot=record-group-row-label]`), not from `record-group`: its `start` label stays `w-28` everywhere else.
- `labelIcons` (default `true`) puts each property's icon on its label. A `plain` row with a label icon hides the icon of its value through `RecordGroupRow`; a `badge` row takes the label icon only when the badge has none (`badgeHasIcon`: a `select` whose options carry no icon or appearance, `tags`, `people`, `text`), and its pending skeleton takes the badge height.
- A loading value is an `output` with `aria-busy` named by `labels.loadingValue`; the only default text is English.

## Styling

| Attribute | Where |
| --- | --- |
| `data-slot="record-properties"` | the root `fieldset` |
| `data-variant` | the root, `plain` or `badge` |
| `data-slot="record-properties-pending"` | the skeleton `output` of a loading value |

- The descendant selectors on `record-group-row-label` override a pattern class, not a COSS one, so `scripts/override-exceptions.json` has no entry.

## Verify

```bash
bunx biome check packages/ui/src/patterns/record-properties apps/storybook/src/patterns/record-properties
cd apps/storybook && bunx vitest run --project=storybook src/patterns/record-properties
```

## Pointers

- Schema contract: `.specs/record-properties-schema/design.md` and `packages/ui/src/patterns/properties/AGENTS.md`.
- Row alignment: `packages/ui/src/patterns/record-group/AGENTS.md`.
