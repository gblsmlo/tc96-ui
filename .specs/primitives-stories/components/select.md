# Select

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-select--default | primitives-select--default | kept; render passes the args through | — |
| primitives-select--small | primitives-select-sizes--small | moved | 1 |
| primitives-select--large | primitives-select-sizes--large | moved | 1 |
| primitives-select--disabled | primitives-select-states--disabled | moved | 1 |
| primitives-select--invalid | primitives-select-states--invalid | moved; error text linked through Field | 1, 19 |
| primitives-select--open | primitives-select-states--open | moved | 1 |
| primitives-select--without-label | primitives-select-layouts--without-label | moved | 1 |
| primitives-select--with-icon | primitives-select-layouts--icon-before-value | moved, renamed | 1, 14 |
| primitives-select--with-groups | primitives-select-layouts--grouped-options | moved, renamed | 1, 14 |
| primitives-select--multiple | primitives-select-states--several-selected | moved to the condition it shows | 12, 14 |
| primitives-select--in-field | primitives-select-layouts--in-field | moved | 1 |
| primitives-select--select-button-as-trigger | moved to SelectButton `Default` (select-button.md) | own component | 5 |
| primitives-select--opens-from-trigger | primitives-select-behaviors--opens-on-click | moved, renamed | 1, 8, 15, 27 |
| primitives-select--opens-below-trigger | primitives-select-behaviors--opens-below-the-trigger | bounding boxes in place of data-side / data-align | 23, 25 |
| primitives-select--selects-on-click | primitives-select-behaviors--selects-on-click | moved | 1, 8, 27 |
| primitives-select--check-on-the-right | primitives-select-behaviors--marks-the-selected-option-at-the-end | data-selected assertion dropped | 23, 25 |
| primitives-select--selects-with-keyboard | primitives-select-behaviors--selects-with-the-keyboard | focus in place of data-highlighted | 15 |
| primitives-select--closes-on-escape | primitives-select-behaviors--closes-on-escape | moved | 1, 8, 27 |
| primitives-select--multiple-stays-open | primitives-select-behaviors--stays-open-while-several-are-picked | waits for the selection instead of sleeping | 15, 26 |
| primitives-select--multiple-value-is-array | primitives-select-behaviors--reports-several-values-as-a-list | renamed | 15 |
| primitives-select--multiple-is-announced | removed | asserted `aria-multiselectable`, a mirror of `multiple`; `aria-selected` is proved by `StaysOpenWhileSeveralArePicked` | 25 |
| primitives-select--aligns-item-with-trigger | primitives-select-behaviors--lays-the-selected-option-over-the-trigger | data-side assertion dropped | 23, 25 |
| primitives-select--disabled-stays-closed | primitives-select-behaviors--disabled-is-skipped-by-tab | a click on a natively disabled button proves nothing | 15 |
| primitives-select--label-focuses-trigger | primitives-select-behaviors--focuses-the-trigger-from-the-label | renamed | 15 |
| primitives-select--named-by-field-label | primitives-select-behaviors--takes-its-name-and-description-from-the-field | renamed | 15 |
| primitives-select--required-blocks-submit | primitives-select-behaviors--blocks-the-submit-while-required-and-empty | renamed | 15, 27 |
| primitives-select--submits-its-value | primitives-select-behaviors--submits-the-selected-value | renamed | 15, 27 |
| primitives-select--select-button-shows-combobox-value | moved to SelectButton `ShowsTheValuePickedInItsCombobox` (select-button.md) | own component | 5 |
| primitives-select--select-button-check-on-the-right | moved to SelectButton `MarksTheSelectedOptionAtTheEnd` (select-button.md) | own component | 5 |
| primitives-select--sizes-step-up | primitives-select-behaviors--grows-taller-with-each-size | renamed | 15 |
| (new) | primitives-select-states--selected | written | 28 |
| (new) | primitives-select-states--disabled-option | written | 28 |
| (new) | primitives-select-layouts--selected-option-over-trigger | written | 28 |
| (new) | primitives-select-layouts--popup-on-top | written | 28 |
| (new) | primitives-select-layouts--popup-on-right | written | 28 |
| (new) | primitives-select-layouts--popup-on-left | written | 28 |
| (new) | primitives-select-layouts--popup-aligned-to-center | written | 28 |
| (new) | primitives-select-layouts--popup-aligned-to-end | written | 28 |
| (new) | primitives-select-behaviors--moves-to-the-option-of-the-typed-letter | written | 28 |
| (new) | primitives-select-behaviors--disabled-option-ignores-enter | written | 28 |

## Result

| | Before | After (Select + SelectButton) |
| --- | --- | --- |
| Stories | 30 | 36 + 8 |
| Plays | 18 | 17 + 3 |
| Tests per theme | 30 | 44 |
| Flip proof | — | 20 of 20 proved |

## Not adjusted

- `querySelector('svg')` in `MarksTheSelectedOptionAtTheEnd`: the check mark has no role.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/select.tsx:157 | `SelectValue` with `multiple` shows the raw list; a built-in summary would spare every caller the render function. |

## Not covered by the skill

- `SelectButton` meets the three rules for a second component: it got `select-button/` (row 5), with the Combobox composition as its meta `render`.
- `multiple` is a mode prop with no scale or look: its closed, filled state is the States story `SeveralSelected`.
- `OpensBelowTheTrigger`: the popup is as wide as the trigger here, so `align="start"` cannot be told apart from `center`; the play checks the left edges within 8px.
