# gauge-ring

New folder, split from `gauge/` (row 5). The old story is mapped in gauge.md.

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| (new) | primitives-gaugering--default | new root | 5, 28 |
| (new) | primitives-gaugering-layouts--beside-text | from Gauge `DecorativeRing` | 5, 28 |
| (new) | primitives-gaugering-layouts--value-inside | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-variants--foreground | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-variants--success | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-variants--warning | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-variants--destructive | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-variants--info | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-variants--custom-color | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-sizes--small | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-sizes--large | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-states--empty | value or state with no story | 5, 28 |
| (new) | primitives-gaugering-behaviors--is-hidden-from-assistive-technology | play from Gauge `DecorativeRing` | 5, 28 |
| (new) | primitives-gaugering-behaviors--clamps-a-ratio-above-one-to-a-full-ring | value or state with no story | 5, 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 0 | 14 |
| Plays | 0 | 2 |
| Tests per theme | 0 | 14 |
| Flip proof | — | 2 of 2 proved |

## Not adjusted

- Both plays use `querySelector`: the ring is `aria-hidden` and has no role.
- The old "no text inside and two circles" assertions of `DecorativeRing` were structure only and are gone; the two circles of a drawn ring are proved by Gauge `TellsZeroApartFromEmpty`.
