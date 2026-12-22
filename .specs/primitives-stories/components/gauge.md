# gauge

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-gauge--default | primitives-gauge--default | sets no arg of its own; `data-*` mirrors of defaults dropped | 17, 21, 25 |
| primitives-gauge--default | primitives-gauge-behaviors--reports-its-value-on-a-custom-range | play (value 50 of 200) | 21 |
| primitives-gauge--segmented | primitives-gauge-variants--segmented | look only | 1, 12 |
| primitives-gauge--segmented | primitives-gauge-behaviors--fills-its-segments-by-its-share-of-the-range | play | 21 |
| primitives-gauge--ring | primitives-gauge-variants--ring | look only | 1, 12, 13 |
| primitives-gauge--ring | primitives-gauge-layouts--value-inside-ring | the ring with content, split off | 13 |
| primitives-gauge--ring | primitives-gauge-behaviors--centers-its-content-in-the-ring | compares centres in place of the text the story wrote | 21, 24 |
| primitives-gauge--ring | primitives-gauge-behaviors--grows-wider-with-each-size-as-a-ring | comparison in place of the 56px width | 21 |
| primitives-gauge--stack | moved to GaugeStack (gauge-stack.md) | own component | 5 |
| primitives-gauge--decorative-ring | moved to GaugeRing (gauge-ring.md) | own component | 5 |
| primitives-gauge--empty | primitives-gauge-states--empty | look only | 1, 13 |
| primitives-gauge--empty | primitives-gauge-states--empty-ring | the empty ring | 1, 13 |
| primitives-gauge--empty | primitives-gauge-behaviors--tells-zero-apart-from-empty | play, ring | 21, 25 |
| primitives-gauge--empty | primitives-gauge-behaviors--draws-no-fill-on-an-empty-bar | play, bar, now with a value above zero | 21, 22 |
| primitives-gauge--sizes | primitives-gauge-sizes--all | side-by-side kept | 11 |
| primitives-gauge--sizes | primitives-gauge-sizes--small | one story per size | 28 |
| primitives-gauge--sizes | primitives-gauge-sizes--large | one story per size | 28 |
| primitives-gauge--sizes | primitives-gauge-behaviors--grows-thicker-with-each-size | comparison in place of pixel values | 21 |
| primitives-gauge--sizes | primitives-gauge-behaviors--grows-wider-with-each-size-as-a-ring | comparison in place of pixel values | 21 |
| primitives-gauge--tones | primitives-gauge-variants--all | side-by-side kept; `data-tone` and class assertions dropped | 11, 24, 25 |
| primitives-gauge--tones | primitives-gauge-variants--foreground | one story per tone | 28 |
| primitives-gauge--tones | primitives-gauge-variants--success | one story per tone | 28 |
| primitives-gauge--tones | primitives-gauge-variants--warning | one story per tone | 28 |
| primitives-gauge--tones | primitives-gauge-variants--destructive | one story per tone | 28 |
| primitives-gauge--tones | primitives-gauge-variants--info | one story per tone | 28 |
| primitives-gauge--custom-color | primitives-gauge-variants--custom-color | look only, on the bar; inline colour assertions dropped | 12, 24 |
| primitives-gauge--clamps-value | primitives-gauge-behaviors--clamps-its-value-to-the-range | moved, renamed, back in the sidebar | 8, 15 |

`Stack` and `DecorativeRing` left for `gauge-stack/` and `gauge-ring/`, so `GaugeRing` and `GaugeStack` also left `subcomponents`.

## Result

| | Before (all three components) | After: gauge | gauge-ring | gauge-stack |
| --- | --- | --- | --- | --- |
| Stories | 10 | 24 | 14 | 7 |
| Plays | 10 | 8 | 2 | 3 |
| Tests per theme | 10 | 22 | 14 | 7 |
| Flip proof | not run | 8 of 8 proved | 2 of 2 proved | 3 of 3 proved |

Both themes passed: gauge 44 of 44, gauge-ring 28 of 28, gauge-stack 14 of 14.

## Not adjusted

- `TellsZeroApartFromEmpty`, `DrawsNoFillOnAnEmptyBar` and `FillsItsSegmentsByItsShareOfTheRange` use `querySelector`: the arcs, the indicator and the segments have no role (`aria-hidden` or presentational).
- The fill colour is not asserted by any play (row 24): `color` winning over `tone` on the indicator, the segments and the arc is no longer proved.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/gauge/gauge.tsx:266 | `variant="ring"` adds `children` and `strokeWidth` and changes what `size` means; a separate ring component would say so in the types. |

## Not covered by the skill

- `variant` swaps the parts drawn (bar, segments, ring) and is also the look the caller picks; kept in Variants, not Layouts.
