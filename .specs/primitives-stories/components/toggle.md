# Toggle

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-toggle--default | primitives-toggle--default | kept | — |
| primitives-toggle--outline | primitives-toggle-variants--outline | moved | 1 |
| primitives-toggle--size-sm | primitives-toggle-sizes--small | moved, full size name | 1, 14 |
| primitives-toggle--size-lg | primitives-toggle-sizes--large | moved, full size name | 1, 14 |
| primitives-toggle--pressed | primitives-toggle-states--pressed | moved | 1 |
| primitives-toggle--disabled | primitives-toggle-states--disabled | moved | 1 |
| primitives-toggle--icon-only | primitives-toggle-layouts--without-label | moved, renamed | 1, 14 |
| primitives-toggle--leading-icon | primitives-toggle-layouts--icon-before-label | moved, renamed | 1, 14 |
| primitives-toggle--toggles-on-click | primitives-toggle-behaviors--toggles-on-click | moved, back in the sidebar | 1, 8, 27 |
| primitives-toggle--keyboard-toggle | primitives-toggle-behaviors--toggles-on-space | split, one key each | 22 |
| primitives-toggle--keyboard-toggle | primitives-toggle-behaviors--toggles-on-enter | split, one key each | 22 |
| primitives-toggle--focus-visible-from-keyboard | primitives-toggle-behaviors--shows-focus-ring-from-keyboard | moved, renamed | 1, 15 |
| primitives-toggle--icon-only-named-by-label | removed | asserted the label and the aria-hidden the story wrote; `WithoutLabel` keeps the look and axe checks the name | 25 |
| primitives-toggle--controlled-follows-pressed | primitives-toggle-behaviors--keeps-its-state-when-controlled | moved, renamed | 15, 27 |
| primitives-toggle--canceled-change-keeps-state | primitives-toggle-behaviors--keeps-its-state-when-the-change-is-canceled | moved, renamed | 15, 27 |
| primitives-toggle--disabled-ignores-clicks | removed | a click on a natively disabled button proves nothing; `DisabledIsSkippedByTab` proves it is blocked | 15 |
| primitives-toggle--disabled-leaves-tab-order | primitives-toggle-behaviors--disabled-is-skipped-by-tab | moved, asserts where focus lands | 15 |
| primitives-toggle--never-submits-form | primitives-toggle-behaviors--does-not-submit-its-form | moved, renamed | 15, 27 |
| primitives-toggle--sizes-grow-in-height | primitives-toggle-behaviors--grows-taller-with-each-size | bounding box in place of computed style | 24 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 18 | 17 |
| Plays | 10 | 9 |
| Tests per theme | 18 | 17 |
| Flip proof | — | 9 of 9 proved |

## Not adjusted

- `ShowsFocusRingFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).
