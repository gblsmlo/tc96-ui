# icon-frame

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-iconframe--default | primitives-iconframe--default | kept; play removed (tag, `data-*`, inline colour and background checks) | 21, 24, 25 |
| primitives-iconframe--default | primitives-iconframe-behaviors--hides-its-icon-from-assistive-technology | the `aria-hidden` default, proved through the accessibility tree | 21 |
| primitives-iconframe--sizes | primitives-iconframe-sizes--all | side-by-side kept as `All`; one story per value | 11, 28 |
| primitives-iconframe--sizes | primitives-iconframe-behaviors--grows-with-its-icon-at-each-size | comparison in place of exact pixels and `data-size` | 21, 25 |
| primitives-iconframe--shapes | primitives-iconframe-variants--rounded | one value of a look prop; class and `data-shape` checks removed | 12, 24, 25 |
| primitives-iconframe--variants | primitives-iconframe-variants--all | side-by-side kept as `All`; `data-variant` checks removed | 11, 25 |
| primitives-iconframe--plain | primitives-iconframe-variants--plain | moved; computed background removed | 1, 24 |
| primitives-iconframe--without-color | primitives-iconframe-variants--without-color | moved; class and inline style checks removed | 1, 24 |
| primitives-iconframe--as-div | removed | only set `render`; `render` is a control of `Default` | 3 |
| primitives-iconframe--explicit-icon-size | primitives-iconframe-behaviors--lets-the-icon-keep-its-own-size | moved, renamed | 8, 12, 14 |
| primitives-iconframe--class-name-wins | removed | asserted only classes; nothing a user measures (a corner radius) | 24, 25 |
| (new) | primitives-iconframe-sizes--small | written | 28 |
| (new) | primitives-iconframe-sizes--large | written | 28 |
| (new) | primitives-iconframe-sizes--extra-large | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 9 | 12 |
| Plays | 9 | 3 |
| Tests per theme | 9 | 10 |
| Flip proof | — | 3 of 3 proved |

## Not adjusted

- `GrowsWithItsIconAtEachSize` finds each frame by test id and its icon with `querySelector('svg')`: the frame is `aria-hidden`.
- No longer proved: the element is a `span` (or what `render` passes), the `color` tint, and that `className` wins over the shape.
