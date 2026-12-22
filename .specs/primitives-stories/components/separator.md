# separator

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-separator--default | primitives-separator--default | kept; play moved to Behaviors | 21 |
| primitives-separator--default | primitives-separator-behaviors--fills-the-width-of-its-container | play, compared with its container in place of 1px and parentElement | 21, 23 |
| primitives-separator--vertical | primitives-separator-layouts--between-items-in-a-row | moved, named by where it goes | 1, 14 |
| primitives-separator--vertical | primitives-separator-behaviors--stretches-to-the-height-of-its-row | play; `data-orientation` mirror dropped | 21, 25 |
| primitives-separator--fixed-height | primitives-separator-sizes--size-16 | look moved, size set by the documented `h-4` class | 1, 14 |
| primitives-separator--fixed-height | primitives-separator-behaviors--takes-its-height-from-a-class | play, shorter than the row and centred | 21 |
| primitives-separator--custom-color | primitives-separator-variants--input-color | moved; colour assertion removed | 12, 24 |
| primitives-separator--section-above-row | primitives-separator-layouts--between-section-and-row | moved, renamed | 1, 14 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 5 | 8 |
| Plays | 4 | 3 |
| Tests per theme | 5 | 8 |
| Flip proof | — | 3 of 3 proved |

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/separator.tsx:6 | The doc comment says a `h-*` class sets the height of a vertical line but lists no sizes. |

## Not covered by the skill

- `bg-input` and `h-4` are looks set through a class: the pictures are not verified by a test (`h-4` height is, by `TakesItsHeightFromAClass`).
