# Combobox

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-combobox--default | primitives-combobox--default | kept; render passes the args through | — |
| primitives-combobox--small | primitives-combobox-sizes--small | moved | 1 |
| primitives-combobox--large | primitives-combobox-sizes--large | moved | 1 |
| primitives-combobox--disabled | primitives-combobox-states--disabled | moved | 1 |
| primitives-combobox--invalid | primitives-combobox-states--invalid | moved; error text linked through Field | 1, 19 |
| primitives-combobox--open | primitives-combobox-states--open | moved | 1 |
| primitives-combobox--with-start-addon | primitives-combobox-layouts--icon-at-start | moved, renamed | 1, 14 |
| primitives-combobox--with-clear | primitives-combobox-layouts--clear-at-end | moved, renamed | 1, 14 |
| primitives-combobox--without-trigger | primitives-combobox-layouts--without-trigger | moved | 1 |
| primitives-combobox--multiple | primitives-combobox-layouts--chips-in-input | moved: the prop swaps the parts | 12, 14 |
| primitives-combobox--with-groups | primitives-combobox-layouts--grouped-options | moved, renamed | 1, 14 |
| primitives-combobox--input-inside-popup | primitives-combobox-layouts--search-in-popup | moved, renamed | 1, 14 |
| primitives-combobox--in-field | primitives-combobox-layouts--in-field | moved | 1 |
| primitives-combobox--filters-as-you-type | primitives-combobox-behaviors--filters-as-you-type | moved | 1, 8 |
| primitives-combobox--empty-when-nothing-matches | primitives-combobox-behaviors--announces-when-nothing-matches | split; data-slot and data-empty assertions dropped | 22, 23, 25 |
| primitives-combobox--empty-when-nothing-matches | primitives-combobox-behaviors--marks-the-input-while-the-list-is-empty | split | 22 |
| primitives-combobox--selects-with-keyboard | primitives-combobox-behaviors--selects-with-the-keyboard | moved | 1, 8, 27 |
| primitives-combobox--groups-follow-the-filter | primitives-combobox-behaviors--groups-follow-the-filter | moved | 1, 8 |
| primitives-combobox--check-on-the-right | primitives-combobox-behaviors--marks-the-selected-option-at-the-end | data-selected assertion dropped | 23, 25 |
| primitives-combobox--opens-from-trigger | primitives-combobox-behaviors--opens-from-trigger | moved | 1, 8, 27 |
| primitives-combobox--closes-on-escape | primitives-combobox-behaviors--closes-on-escape | moved | 1, 8, 27 |
| primitives-combobox--clears-value | primitives-combobox-behaviors--clears-the-selection | split | 22 |
| primitives-combobox--clears-value | primitives-combobox-behaviors--trigger-hides-while-clear-shows | split | 22 |
| primitives-combobox--chips-follow-value | primitives-combobox-behaviors--removes-a-value-from-its-chip | split; aria-multiselectable dropped | 22, 25 |
| primitives-combobox--chips-follow-value | primitives-combobox-behaviors--adds-a-chip-for-each-picked-option | split | 22 |
| primitives-combobox--disabled-stays-closed | primitives-combobox-behaviors--disabled-is-skipped-by-tab | a click on a natively disabled control proves nothing | 15 |
| primitives-combobox--named-by-field-label | primitives-combobox-behaviors--takes-its-name-and-description-from-the-field | data-slot assertion dropped | 15, 25 |
| primitives-combobox--submits-its-value | primitives-combobox-behaviors--submits-the-picked-value | renamed | 15, 27 |
| primitives-combobox--search-inside-popup | primitives-combobox-behaviors--moves-focus-to-the-search-in-popup | split; aria-haspopup dropped, the dialog role proves it | 22, 25 |
| primitives-combobox--search-inside-popup | primitives-combobox-behaviors--shows-in-the-trigger-the-option-picked-in-popup | split | 22 |
| primitives-combobox--sizes-step-up | primitives-combobox-behaviors--grows-taller-with-each-size | renamed | 15 |
| (new) | primitives-combobox-states--selected | written | 28 |
| (new) | primitives-combobox-states--empty | written | 28 |
| (new) | primitives-combobox-states--disabled-option | written | 28 |
| (new) | primitives-combobox-layouts--popup-on-top | written | 28 |
| (new) | primitives-combobox-layouts--popup-on-right | written | 28 |
| (new) | primitives-combobox-layouts--popup-on-left | written | 28 |
| (new) | primitives-combobox-layouts--popup-aligned-to-center | written | 28 |
| (new) | primitives-combobox-layouts--popup-aligned-to-end | written | 28 |
| (new) | primitives-combobox-behaviors--disabled-option-ignores-enter | written | 28 |
| (new) | primitives-combobox-behaviors--opens-below-the-input | written | 28 |
| (new) | primitives-combobox-behaviors--returns-focus-to-the-trigger-on-escape | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 27 | 42 |
| Plays | 14 | 21 |
| Tests per theme | 27 | 42 |
| Flip proof | — | 21 of 21 proved |

## Not adjusted

- `querySelector('svg')` in `MarksTheSelectedOptionAtTheEnd`: the check mark has no role.
- `MarksTheInputWhileTheListIsEmpty` reads `data-list-empty`, set by the component while typing; kept for coverage.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/combobox.tsx:479 | The chip remove button defaults to `aria-label="Remove"`, so two chips share a name unless the caller sets `removeProps`. |

## Not covered by the skill

- `multiple` swaps the input for chips: a Layouts story (`ChipsInInput`), with no `multiple` variant.
- In `AddsAChipForEachPickedOption` the list closes when an option is picked from a typed query, and Escape with the list closed clears every chip (Base UI default); the play no longer presses it.
