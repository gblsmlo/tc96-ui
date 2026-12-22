# slider

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-slider--default | primitives-slider--default | kept; play moved to Behaviors | 21 |
| primitives-slider--default | primitives-slider-behaviors--names-its-thumb-from-the-field-label | split | 22 |
| primitives-slider--default | primitives-slider-behaviors--reports-a-keyboard-change-and-its-commit | split | 22, 27 |
| primitives-slider--default | primitives-slider-behaviors--marks-itself-dirty-and-touched-after-a-change | split | 22 |
| primitives-slider--bounds | primitives-slider-behaviors--stops-at-its-minimum-and-maximum | moved, renamed; min and max attributes replaced by Home and End | 15, 25 |
| primitives-slider--step | primitives-slider-behaviors--moves-by-the-given-step | moved, renamed | 15, 21 |
| primitives-slider--range | primitives-slider-layouts--two-thumbs | moved, renamed | 12, 14 |
| primitives-slider--range | primitives-slider-behaviors--names-each-thumb-of-a-range | split | 22 |
| primitives-slider--range | primitives-slider-behaviors--says-which-end-of-the-range-each-thumb-is | split | 22 |
| primitives-slider--range | primitives-slider-behaviors--shows-both-values-of-a-range | split | 22 |
| primitives-slider--range-minimum-distance | primitives-slider-behaviors--keeps-the-thumbs-the-minimum-distance-apart | moved, renamed | 15, 27 |
| primitives-slider--formatted-value | primitives-slider-behaviors--formats-its-value-as-asked | moved, renamed | 15, 21 |
| primitives-slider--vertical | primitives-slider-layouts--vertical-track | moved, renamed | 12, 14 |
| primitives-slider--vertical | primitives-slider-behaviors--moves-up-towards-the-maximum-when-vertical | play moved; data-slot query and computed visibility dropped | 21, 23, 24 |
| primitives-slider--disabled | primitives-slider-states--disabled | moved | 1 |
| primitives-slider--disabled | primitives-slider-behaviors--disabled-is-skipped-by-tab | play moved; data-disabled and pointer-events dropped, Tab lands on the neighbour | 15, 24, 25 |
| primitives-slider--slider-only | primitives-slider-layouts--track-only | moved, renamed | 1, 14 |
| primitives-slider--without-value | primitives-slider-layouts--without-value | moved | 1 |
| primitives-slider--with-icons | primitives-slider-layouts--icons-at-both-ends | moved, renamed | 1, 14 |
| primitives-slider--with-scale | primitives-slider-layouts--scale-below | moved, renamed | 1, 14 |
| primitives-slider--with-input | primitives-slider-layouts--number-input-beside | moved, renamed | 1, 14 |
| primitives-slider--controlled | primitives-slider-behaviors--follows-the-value-it-is-given | moved, renamed; data-slot query dropped | 15, 23 |
| primitives-slider--keyboard-large-steps | primitives-slider-behaviors--takes-large-steps-with-shift-and-page-keys | renamed, back in the sidebar | 8, 15 |
| primitives-slider--keyboard-large-steps | primitives-slider-behaviors--stops-at-its-minimum-and-maximum | Home and End proved here | 22 |
| primitives-slider--range-at-bounds | primitives-slider-behaviors--keeps-its-thumbs-inside-the-track | renamed; roles in place of data-slot | 15, 23 |
| primitives-slider--focus-ring | primitives-slider-behaviors--shows-focus-ring-from-keyboard | renamed; computed style kept | 8, 15 |
| primitives-slider--submits-thumb-values | primitives-slider-behaviors--submits-both-values-under-its-name | renamed | 15, 27 |
| (new) | primitives-slider-layouts--thumbs-centered-on-the-ends | written | 28 |
| (new) | primitives-slider-behaviors--moves-to-where-its-track-is-pressed | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 18 | 28 |
| Plays | 13 | 18 |
| Tests per theme | 18 | 28 |
| Flip proof | — | 18 of 18 proved |

The "before" counts come from the old files and ids; the old tests were not run.

## Not adjusted

- `ShowsFocusRingFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900). It and `MovesToWhereItsTrackIsPressed` use `querySelector`: the thumb box and the track have no role.
