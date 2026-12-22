# meter

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-meter--default | primitives-meter--default | kept, no play, label "Storage used" | 21 |
| primitives-meter--default | primitives-meter-behaviors--is-named-by-its-label | play, one guarantee each; part counts and `data-slot` checks dropped | 21, 22 |
| primitives-meter--default | primitives-meter-behaviors--hides-the-value-text-from-assistive-technology | play, one guarantee each | 21, 22 |
| primitives-meter--bar-only | primitives-meter-layouts--without-label-and-value | moved, renamed | 1, 14 |
| primitives-meter--bar-only | primitives-meter-behaviors--fills-its-track-by-the-share-without-children | play; box widths in place of the inline width and the 8px height | 21, 24 |
| primitives-meter--children-replace-track | primitives-meter-layouts--without-track | moved, renamed | 1, 14 |
| primitives-meter--children-replace-track | primitives-meter-behaviors--replaces-its-track-with-its-children | play | 21 |
| primitives-meter--value-beside | primitives-meter-layouts--value-beside-track | moved, renamed | 1, 14 |
| primitives-meter--custom-range | primitives-meter-behaviors--shows-the-share-of-a-custom-range | moved, renamed; `aria-valuemin` and `aria-valuemax` mirrors dropped | 21, 24, 25 |
| primitives-meter--clamps-to-range | primitives-meter-behaviors--clamps-its-value-to-the-range | moved, renamed, back in the sidebar | 8, 15 |
| primitives-meter--formatted-value | primitives-meter-behaviors--formats-its-value-for-the-locale | moved, renamed | 15, 21 |
| primitives-meter--custom-text | primitives-meter-behaviors--announces-and-shows-text-of-its-own | moved, renamed | 15, 21 |
| primitives-meter--raw-value | primitives-meter-behaviors--passes-the-unclamped-value-to-its-text-functions | moved, renamed | 15, 21 |
| primitives-meter--follows-value | primitives-meter-behaviors--follows-its-value | moved, renamed | 15, 21 |

`meter-frame.tsx` merged into `meter-fixtures.tsx` (row 6).

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 10 | 14 |
| Plays | 9 | 10 |
| Tests per theme | 10 | 14 |
| Flip proof | not run | 10 of 10 proved |

## Not adjusted

- `shareOfTrack` and `ReplacesItsTrackWithItsChildren` use `querySelector`: the track and the indicator have no role.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/meter.tsx:19 | `aria-valuenow` is clamped but `getAriaValueText` and `MeterValue` children get the raw value, so they can announce "12 of 10"; say it in the doc comment (locked in by `PassesTheUnclampedValueToItsTextFunctions`, as the old story did). |
