# table

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-table--default | primitives-table--default | kept; play moved to Behaviors | 21 |
| primitives-table--default | primitives-table-behaviors--lists-its-data-under-the-columns | split; tag check removed | 22, 24 |
| primitives-table--default | primitives-table-behaviors--shows-its-caption-below-the-rows | split | 22 |
| primitives-table--with-footer | primitives-table-layouts--total-in-footer | moved, renamed | 1, 14 |
| primitives-table--with-footer | primitives-table-behaviors--puts-the-total-after-the-rows | tag, `data-slot` and element path checks replaced by the last row | 23, 25 |
| primitives-table--with-selection | primitives-table-layouts--selection-column | moved, renamed | 1, 14 |
| primitives-table--with-selection | primitives-table-behaviors--shrinks-the-selection-column-to-its-checkbox | cell found by role | 21, 23 |
| primitives-table--selected-row | primitives-table-states--selected-row | one table per story, no duplicate key | 13 |
| primitives-table--selected-row | primitives-table-states--card-selected-row | second table; computed background removed | 13, 24 |
| primitives-table--empty-body | primitives-table-states--empty | moved, named by the condition | 1, 14 |
| primitives-table--row-headers | primitives-table-layouts--row-headers | moved | 1 |
| primitives-table--row-headers | primitives-table-behaviors--names-each-row-by-its-header | play; `data-slot` check removed | 21, 25 |
| primitives-table--in-card-frame | primitives-table-variants--card | the look on its own | 13 |
| primitives-table--in-card-frame | primitives-table-layouts--in-card-frame | play removed: `data-variant`, computed border and radius | 1, 24, 25 |
| primitives-table--scroll-region | primitives-table-layouts--narrow-scrolling-region | moved, renamed | 1, 14 |
| primitives-table--scroll-region | primitives-table-behaviors--lets-the-container-take-keyboard-focus | focus by Tab in place of tag and attribute checks | 22, 25 |
| primitives-table--scroll-region | primitives-table-behaviors--scrolls-sideways-without-wrapping-cells | split; element paths removed | 22, 23 |
| primitives-table--props-reach-table | primitives-table-behaviors--is-named-by-its-aria-label | moved, renamed; class and path checks removed | 8, 15, 24 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 9 | 18 |
| Plays | 8 | 8 |
| Tests per theme | 9 | 18 |
| Flip proof | — | 8 of 8 proved |

## Not adjusted

- The React key warnings of the two tables in `SelectedRow` are gone: one table per story. The test log prints no `stderr` (#914).
- No longer proved: the selected row and the card corners (looks, kept as stories), the part tags and `data-slot`s, `className` landing on the `table`.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/table.tsx:19 | The table ships no loading or error state; the caller writes the empty row by hand. |

## Not covered by the skill

- The `Table*` parts meet the three conditions for folders of their own but are only meant inside a `Table`: left in `subcomponents`.
