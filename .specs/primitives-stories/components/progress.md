# progress

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-progress--default | primitives-progress--default | kept, no play, label "Upload progress"; `max` 100 (the default) dropped | 17, 21 |
| primitives-progress--default | primitives-progress-behaviors--is-named-by-its-label | play, one guarantee each; `aria-valuemin`/`max` default mirrors dropped | 21, 22, 25 |
| primitives-progress--default | primitives-progress-behaviors--reports-its-value-as-a-percentage | play, one guarantee each | 21, 22 |
| primitives-progress--default | primitives-progress-behaviors--hides-the-value-text-from-assistive-technology | play, one guarantee each | 21, 22 |
| primitives-progress--custom-range | primitives-progress-behaviors--shows-the-share-of-a-custom-maximum | moved, renamed; box widths in place of the inline width | 15, 21, 24 |
| primitives-progress--clamped | primitives-progress-behaviors--clamps-its-value-to-the-maximum | moved, renamed | 15, 21 |
| primitives-progress--indeterminate | primitives-progress-states--indeterminate | look | 12 |
| primitives-progress--indeterminate | primitives-progress-behaviors--reports-no-value-when-indeterminate | play, what is announced | 21, 22 |
| primitives-progress--indeterminate | primitives-progress-behaviors--draws-no-fill-when-indeterminate | play, what is drawn | 21, 22 |
| primitives-progress--statuses | primitives-progress-states--all | side-by-side kept, renamed | 11 |
| primitives-progress--statuses | primitives-progress-states--complete | one story per state | 28 |
| primitives-progress--statuses | primitives-progress-behaviors--marks-every-part-with-its-status | play | 21 |
| primitives-progress--bar-only | primitives-progress-layouts--without-label-and-value | moved, renamed | 1, 14 |
| primitives-progress--without-value | primitives-progress-layouts--without-value | moved | 1 |
| primitives-progress--value-beside | primitives-progress-layouts--value-beside-track | moved, renamed | 1, 14 |
| primitives-progress--built-in-track | primitives-progress-behaviors--fills-its-track-by-the-share-without-children | play; the 6px height assertion dropped, the look is `WithoutLabelAndValue` | 12, 21, 24 |
| primitives-progress--formatted-value | primitives-progress-behaviors--formats-its-value-for-the-locale | moved, renamed | 15, 21 |
| primitives-progress--custom-value-text | primitives-progress-behaviors--announces-and-shows-text-of-its-own | moved, renamed | 15, 21 |
| primitives-progress--follows-value | primitives-progress-behaviors--follows-its-value | moved, renamed, back in the sidebar | 8, 15 |

`progress-frame.tsx` merged into `progress-fixtures.tsx` (row 6).

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 12 | 19 |
| Plays | 9 | 12 |
| Tests per theme | 12 | 18 |
| Flip proof | not run | 12 of 12 proved |

## Not adjusted

- `shareOfTrack`, `indicatorIn` and `MarksEveryPartWithItsStatus` use `querySelector`: the track, the indicator and the parts have no role.
- `MarksEveryPartWithItsStatus` reads `data-*` status attributes: the component sets them from the value and they are its styling hook.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| accessibility | packages/primitives/src/components/progress.tsx:61 | An indeterminate bar draws no fill and no motion, so it looks like 0% on screen. `DrawsNoFillWhenIndeterminate` keeps what the old story proved; drop it if an animation is added. |
