# container

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-container--playground | primitives-container--default | `Playground` replaced by `Default` | 2, 3 |
| primitives-container--playground | primitives-container-behaviors--pads-its-content | padding proved by boxes; `max-width` read removed | 21, 24 |
| primitives-container--sizes | primitives-container-sizes--all | side-by-side kept, out of tests and manifest | 11 |
| primitives-container--sizes | primitives-container-sizes--small | one story per value | 28 |
| primitives-container--sizes | primitives-container-sizes--medium | one story per value | 28 |
| primitives-container--sizes | primitives-container-sizes--extra-large | one story per value | 28 |
| primitives-container--sizes | primitives-container-sizes--full | one story per value | 28 |
| primitives-container--sizes | primitives-container-behaviors--grows-wider-with-each-size | width comparison in place of computed `max-width`; proves the default is between `md` and `xl` | 21, 24 |
| primitives-container--states | primitives-container-layouts--without-padding | `padded={false}` is a layout | 12 |
| primitives-container--states | primitives-container-behaviors--keeps-its-content-flush-without-padding | boxes in place of computed padding | 21, 24 |
| (new) | primitives-container-behaviors--centers-its-content | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 3 | 11 |
| Plays | 3 | 4 |
| Tests per theme | 3 | 10 |
| Flip proof | — | 4 of 4 proved |
