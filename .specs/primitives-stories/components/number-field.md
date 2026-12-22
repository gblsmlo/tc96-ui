# number-field

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-numberfield--default | primitives-numberfield--default | kept; play moved to Behaviors | 21 |
| primitives-numberfield--default | primitives-numberfield-behaviors--is-announced-as-a-number-field | split | 22 |
| primitives-numberfield--default | primitives-numberfield-behaviors--reports-why-a-stepper-changed-the-value | split | 22, 27 |
| primitives-numberfield--default | primitives-numberfield-behaviors--keeps-the-steppers-out-of-the-tab-order | split; tabindex assertions replaced by where Tab lands | 22, 25 |
| primitives-numberfield--default | primitives-numberfield-behaviors--points-the-steppers-at-its-input | split | 22 |
| primitives-numberfield--step | primitives-numberfield-behaviors--steps-by-the-given-step | moved, renamed | 15, 21 |
| primitives-numberfield--bounds | primitives-numberfield-behaviors--disables-the-stepper-at-each-bound | moved, renamed; data-disabled replaced by disabled buttons | 15, 25 |
| primitives-numberfield--clamps-on-blur | primitives-numberfield-behaviors--clamps-a-typed-value-on-blur | moved, renamed | 15, 21 |
| primitives-numberfield--typed-input | primitives-numberfield-behaviors--ignores-characters-that-are-not-numbers | split | 22 |
| primitives-numberfield--typed-input | primitives-numberfield-behaviors--commits-a-typed-value-on-blur | split | 22, 27 |
| primitives-numberfield--currency | primitives-numberfield-behaviors--formats-a-currency-value-on-blur | moved, renamed | 15, 21 |
| primitives-numberfield--with-scrub-area | primitives-numberfield-layouts--scrub-label-above | moved, renamed | 12, 14 |
| primitives-numberfield--with-scrub-area | primitives-numberfield-behaviors--takes-its-name-from-the-scrub-label | data-slot query replaced by the accessible name | 21, 23 |
| primitives-numberfield--without-steppers | primitives-numberfield-layouts--without-steppers | moved | 1 |
| primitives-numberfield--custom-stepper-names | primitives-numberfield-behaviors--takes-custom-names-for-its-steppers | moved, renamed | 15, 21 |
| primitives-numberfield--with-label | primitives-numberfield-layouts--label-above | moved, renamed | 12, 14 |
| primitives-numberfield--with-label | primitives-numberfield-behaviors--takes-its-name-from-a-label-with-its-id | play moved; data-slot query on the root dropped | 21, 23 |
| primitives-numberfield--in-field | primitives-numberfield-layouts--label-above-and-description-below | moved, renamed | 12, 14 |
| primitives-numberfield--in-field | primitives-numberfield-behaviors--takes-its-name-and-description-from-the-field | play moved | 21 |
| primitives-numberfield--in-form | primitives-numberfield-layouts--field-and-submit-button | moved, renamed | 12, 14 |
| primitives-numberfield--in-form | primitives-numberfield-behaviors--shows-the-error-when-submitted-empty | split | 22, 27 |
| primitives-numberfield--in-form | primitives-numberfield-behaviors--submits-its-value-under-the-field-name | split | 22, 27 |
| primitives-numberfield--sizes | primitives-numberfield-sizes--all | renamed, out of tests and manifest | 11 |
| primitives-numberfield--sizes | primitives-numberfield-behaviors--grows-taller-with-each-size | play moved; bounding box in place of computed style | 21, 24 |
| primitives-numberfield--disabled | primitives-numberfield-states--disabled | moved | 1 |
| primitives-numberfield--disabled | primitives-numberfield-behaviors--disabled-is-skipped-by-tab | play moved; asserts where focus lands | 15, 21 |
| primitives-numberfield--disabled | primitives-numberfield-behaviors--disabled-turns-off-both-steppers | split; data-slot, data-disabled and pointer-events replaced by disabled buttons | 22, 23, 24 |
| primitives-numberfield--read-only | primitives-numberfield-states--read-only | moved | 1 |
| primitives-numberfield--read-only | primitives-numberfield-behaviors--read-only-keeps-its-value | play moved; data-readonly dropped | 21, 23 |
| primitives-numberfield--invalid | primitives-numberfield-states--invalid | moved; one field with a linked error in place of the pair; border color comparison removed | 13, 19, 24 |
| primitives-numberfield--keyboard-step | primitives-numberfield-behaviors--steps-with-the-arrow-keys | split | 22 |
| primitives-numberfield--keyboard-step | primitives-numberfield-behaviors--takes-the-large-step-with-shift | split | 22 |
| primitives-numberfield--keyboard-step | primitives-numberfield-behaviors--takes-the-small-step-with-alt | split | 22 |
| primitives-numberfield--keyboard-bounds | primitives-numberfield-behaviors--jumps-to-the-bounds-with-home-and-end | renamed, back in the sidebar | 8, 15 |
| primitives-numberfield--focus-ring | primitives-numberfield-behaviors--shows-focus-ring-from-keyboard | renamed; computed style kept | 8, 15 |
| (new) | primitives-numberfield-sizes--small | written | 28 |
| (new) | primitives-numberfield-sizes--large | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 19 | 37 |
| Plays | 18 | 25 |
| Tests per theme | 19 | 36 |
| Flip proof | — | 25 of 25 proved |

The "before" counts come from the old files and ids; the old tests were not run.

## Not adjusted

- `ShowsFocusRingFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).
- Dragging the scrub label and the mouse wheel have no play: pointer lock and wheel scrub are off or unreliable in the test browser; not verified.
