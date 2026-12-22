# grid

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-grid--playground | primitives-grid--default | `Playground` replaced by `Default`; computed `display` and `gap` reads removed | 2, 3, 24 |
| primitives-grid--columns | primitives-grid-layouts--two-columns | one story per value | 11, 28 |
| primitives-grid--columns | primitives-grid-layouts--three-columns | one story per value | 28 |
| primitives-grid--columns | primitives-grid-layouts--four-columns | one story per value | 28 |
| primitives-grid--columns | primitives-grid-layouts--six-columns | one story per value | 28 |
| primitives-grid--columns | primitives-grid-layouts--twelve-columns | one story per value | 28 |
| primitives-grid--columns | primitives-grid-behaviors--places-as-many-items-per-row-as-its-columns | cell positions in place of computed tracks | 21, 24 |
| primitives-grid--gaps | primitives-grid-behaviors--spreads-items-further-apart-with-each-gap | distance between cells in place of computed `gap` | 21, 24 |
| primitives-grid--as-list | primitives-grid-behaviors--renders-as-the-element-you-pass | moved; `tagName` and computed `display` removed | 15, 24 |
| (new) | primitives-grid-sizes--gap-0 | written | 28 |
| (new) | primitives-grid-sizes--gap-1 | written | 28 |
| (new) | primitives-grid-sizes--gap-3 | written | 28 |
| (new) | primitives-grid-sizes--gap-4 | written | 28 |
| (new) | primitives-grid-sizes--gap-6 | written | 28 |
| (new) | primitives-grid-sizes--gap-8 | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 4 | 15 |
| Plays | 4 | 3 |
| Tests per theme | 4 | 15 |
| Flip proof | — | 3 of 3 proved |

## Not covered by the skill

- `gap` is a numeric scale that is not `size`/`density`: treated as a scale (Sizes), named prop and value (`Gap4`).
- `columns` sets an arrangement: its values are Layouts.
