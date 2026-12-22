# frame

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-frame--default | primitives-frame--default | kept; play removed (tag and `data-slot` checks) | 21, 24, 25 |
| primitives-frame--default | primitives-frame-behaviors--adds-no-heading-of-its-own | the one user-visible guarantee of the old play | 21 |
| primitives-frame--title-only | primitives-frame-layouts--without-description | moved, named by the part left out | 1, 14 |
| primitives-frame--without-header | primitives-frame-layouts--without-header | moved | 1 |
| primitives-frame--without-footer | primitives-frame-layouts--without-footer | moved | 1 |
| primitives-frame--panels-only | primitives-frame-layouts--without-header-and-footer | moved, renamed | 1, 14 |
| primitives-frame--separated-panels | primitives-frame-layouts--stacked-panels | moved, renamed | 1, 14 |
| primitives-frame--separated-panels | primitives-frame-behaviors--separates-adjacent-panels | boxes in place of computed margins and sibling paths | 21, 23, 24 |
| primitives-frame--list-in-panel | primitives-frame-layouts--list-in-panel | moved | 1 |
| primitives-frame--list-in-panel | primitives-frame-behaviors--lets-a-class-remove-the-panel-padding | boxes in place of computed padding, border and radius | 21, 24 |
| primitives-frame--landmarks | primitives-frame-behaviors--exposes-header-and-footer-as-page-landmarks | split: bare frame | 8, 22 |
| primitives-frame--landmarks | primitives-frame-behaviors--is-a-landmark-only-through-its-section | split: frame in a named section | 8, 22 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 8 | 12 |
| Plays | 4 | 5 |
| Tests per theme | 8 | 12 |
| Flip proof | — | 5 of 5 proved |

## Not adjusted

- The React key warnings of the old `children` arrays are gone: the args are fragments. The test log prints no `stderr` (#914).

## Not covered by the skill

- The `Frame*` parts meet the three conditions for folders of their own but are only meant inside a `Frame`: left in `subcomponents`.
