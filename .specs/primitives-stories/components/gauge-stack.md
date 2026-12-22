# gauge-stack

New folder, split from `gauge/` (row 5). The old story is mapped in gauge.md.

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| (new) | primitives-gaugestack--default | from Gauge `Stack` | 5, 28 |
| (new) | primitives-gaugestack-variants--custom-colors | value or state with no story | 5, 28 |
| (new) | primitives-gaugestack-sizes--small | value or state with no story | 5, 28 |
| (new) | primitives-gaugestack-sizes--large | value or state with no story | 5, 28 |
| (new) | primitives-gaugestack-behaviors--names-each-part-by-its-label | play from Gauge `Stack` | 5, 28 |
| (new) | primitives-gaugestack-behaviors--grows-each-part-by-its-value | from Gauge `Stack`, widths in place of `flexGrow` | 5, 28 |
| (new) | primitives-gaugestack-behaviors--gives-a-negative-value-no-share | from Gauge `Stack`, widths in place of `flexGrow` | 5, 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 0 | 7 |
| Plays | 0 | 3 |
| Tests per theme | 0 | 7 |
| Flip proof | — | 3 of 3 proved |

## Not adjusted

- The colour of a part (`part.color`) is not asserted by any play (row 24).

## Not covered by the skill

- A look set on an item of a data prop (`parts[].color`): a Variants story of the root.
