# RadioGroup

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-radiogroup--default | primitives-radiogroup--default | kept; its play moved | 21 |
| primitives-radiogroup--default | primitives-radiogroup-behaviors--selects-the-clicked-radio | split | 22 |
| primitives-radiogroup--default | primitives-radiogroup-behaviors--keeps-its-value-when-the-selected-radio-is-clicked | split | 22 |
| primitives-radiogroup--default | primitives-radiogroup-behaviors--shows-the-dot-on-the-selected-radio | split; `data-checked`/`data-unchecked` dropped | 22, 25 |
| primitives-radiogroup--default | primitives-radiogroup-behaviors--selects-a-radio-when-its-label-is-clicked | split | 22 |
| primitives-radiogroup--no-selection | primitives-radiogroup-states--nothing-selected | the look; `defaultValue: undefined` | 1, 14 |
| primitives-radiogroup--no-selection | primitives-radiogroup-behaviors--puts-the-tab-stop-on-the-first-radio-with-nothing-selected | split | 22 |
| primitives-radiogroup--no-selection | primitives-radiogroup-behaviors--selects-the-focused-radio-with-space | split | 22 |
| primitives-radiogroup--no-selection | primitives-radiogroup-behaviors--does-not-select-on-enter | split | 22 |
| primitives-radiogroup--with-description | primitives-radiogroup-layouts--description-below-label | the look | 1, 14 |
| primitives-radiogroup--with-description | primitives-radiogroup-behaviors--names-and-describes-each-radio | accessible description in place of visibility | 21 |
| primitives-radiogroup--as-cards | primitives-radiogroup-layouts--bordered-cards | moved, renamed | 1, 14 |
| primitives-radiogroup--invalid | primitives-radiogroup-states--invalid | moved; the error text is now shown and linked | 1, 19 |
| primitives-radiogroup--disabled-item | primitives-radiogroup-states--disabled-item | the look | 1 |
| primitives-radiogroup--disabled-item | primitives-radiogroup-behaviors--disabled-item-ignores-clicks | split; `fireEvent.click`; `data-disabled` dropped | 22, 25 |
| primitives-radiogroup--disabled-item | primitives-radiogroup-behaviors--disabled-item-is-skipped-by-arrow-keys | split | 22 |
| primitives-radiogroup--disabled | primitives-radiogroup-states--disabled | the look | 1 |
| primitives-radiogroup--disabled | primitives-radiogroup-behaviors--disabled-ignores-clicks | split; `fireEvent.click`; `data-disabled` dropped | 22, 25 |
| primitives-radiogroup--disabled | primitives-radiogroup-behaviors--disabled-ignores-arrow-keys | split | 22 |
| primitives-radiogroup--read-only | primitives-radiogroup-states--read-only | the look | 1 |
| primitives-radiogroup--read-only | primitives-radiogroup-behaviors--read-only-ignores-clicks | the play; `data-readonly` dropped | 21, 25 |
| primitives-radiogroup--read-only-arrow-keys | primitives-radiogroup-behaviors--read-only-moves-focus-without-selecting | renamed | 15 |
| primitives-radiogroup--in-field | primitives-radiogroup-layouts--inside-a-field | the look | 1, 14 |
| primitives-radiogroup--in-field | primitives-radiogroup-behaviors--takes-its-name-from-the-legend | split; by accessible name in place of the id | 22, 25 |
| primitives-radiogroup--in-field | primitives-radiogroup-behaviors--is-described-by-the-field-description | split | 22 |
| primitives-radiogroup--required | primitives-radiogroup-behaviors--does-not-submit-a-form-while-required-and-empty | split | 22 |
| primitives-radiogroup--required | primitives-radiogroup-behaviors--submits-a-form-once-a-required-radio-is-picked | split | 22 |
| primitives-radiogroup--submits-selected-value | primitives-radiogroup-behaviors--submits-its-default-value-with-its-form | split | 22, 27 |
| primitives-radiogroup--submits-selected-value | primitives-radiogroup-behaviors--submits-the-clicked-value-with-its-form | split | 22, 27 |
| primitives-radiogroup--keyboard-tab-stop | primitives-radiogroup-behaviors--is-a-single-tab-stop-on-the-selected-radio | asserts where the second Tab lands | 15 |
| primitives-radiogroup--keyboard-arrows | primitives-radiogroup-behaviors--moves-the-selection-with-arrow-keys | split | 22 |
| primitives-radiogroup--keyboard-arrows | primitives-radiogroup-behaviors--wraps-the-selection-at-the-ends | split | 22 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 14 | 32 |
| Plays | 12 | 23 |
| Tests per theme | 14 passed | 32 passed |
| Flip proof | — | 23 of 23 proved |

## Not adjusted

- The dot has no role, so `ShowsTheDotOnTheSelectedRadio` finds it by `data-slot`.
