# ScrollArea

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-scrollarea--default | primitives-scrollarea--default | kept, play moved to Behaviors | 21 |
| primitives-scrollarea--default | primitives-scrollarea-behaviors--fills-its-size-with-the-viewport | play split; class asserts replaced by the viewport box | 21, 22, 24 |
| primitives-scrollarea--default | primitives-scrollarea-behaviors--shows-a-scrollbar-only-for-the-overflowing-axis | play split | 21, 22 |
| primitives-scrollarea--default | primitives-scrollarea-behaviors--clamps-long-content-to-the-viewport | play split | 21, 22 |
| primitives-scrollarea--horizontal | primitives-scrollarea-layouts--row-of-cards | moved, renamed | 1, 14 |
| primitives-scrollarea--both-axes | primitives-scrollarea-layouts--rows-wider-than-the-area | moved, renamed | 1, 14 |
| primitives-scrollarea--both-axes | primitives-scrollarea-behaviors--shows-both-scrollbars-and-the-corner | play split | 21, 22 |
| primitives-scrollarea--both-axes | primitives-scrollarea-behaviors--hides-the-scrollbars-from-assistive-technology | play split | 21, 22 |
| primitives-scrollarea--no-overflow | primitives-scrollarea-states--no-overflow | moved | 1 |
| primitives-scrollarea--no-overflow | primitives-scrollarea-behaviors--shows-no-scrollbar-when-content-fits | play split | 21, 22 |
| primitives-scrollarea--no-overflow | primitives-scrollarea-behaviors--stays-out-of-the-tab-order-when-content-fits | play split | 21, 22 |
| primitives-scrollarea--pinned-footer | primitives-scrollarea-layouts--footer-at-the-bottom | moved, renamed | 1, 14 |
| primitives-scrollarea--pinned-footer | primitives-scrollarea-behaviors--lets-a-child-fill-the-viewport | play moved | 21 |
| primitives-scrollarea--nested | primitives-scrollarea-layouts--nested-area | moved, renamed; computed `overscroll-behavior` asserts removed | 1, 21, 24 |
| primitives-scrollarea--scroll-fade | primitives-scrollarea-variants--faded-edges | moved, renamed; computed mask asserts removed | 1, 14, 21, 24 |
| primitives-scrollarea--scrollbar-gutter | primitives-scrollarea-layouts--gutter-beside-content | moved, renamed | 1, 14 |
| primitives-scrollarea--scrollbar-gutter | primitives-scrollarea-behaviors--keeps-content-clear-of-the-scrollbar | computed padding replaced by the two boxes | 21, 24 |
| primitives-scrollarea--unclamped | primitives-scrollarea-layouts--long-names-scrolling-sideways | moved, renamed | 1, 14 |
| primitives-scrollarea--unclamped | primitives-scrollarea-behaviors--lets-long-content-scroll-sideways-when-unclamped | play moved | 21 |
| primitives-scrollarea--focusable-when-scrollable | primitives-scrollarea-behaviors--takes-focus-by-tab-when-content-overflows | play split, back in the sidebar | 1, 8, 22 |
| primitives-scrollarea--focusable-when-scrollable | primitives-scrollarea-behaviors--shows-focus-ring-from-keyboard | play split | 1, 8, 22 |
| primitives-scrollarea--scrollbar-shows-on-hover | primitives-scrollarea-behaviors--shows-the-scrollbar-on-hover | computed opacity replaced by visibility | 1, 8, 24 |
| primitives-scrollarea--scrollbar-shows-while-scrolling | primitives-scrollarea-behaviors--shows-the-scrollbar-while-scrolling | computed opacity replaced by visibility | 1, 8, 24 |
| primitives-scrollarea--overflow-edges-follow-scroll | primitives-scrollarea-behaviors--marks-which-edge-has-more-content | moved, renamed; CSS variable asserts dropped | 1, 8, 24 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 13 | 24 |
| Plays | 12 | 15 |
| Tests per theme | 13 | 24 |
| Flip proof | — | 15 of 15 proved |

## Not adjusted

- `ShowsFocusRingFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).
- The plays find the viewport, content, scrollbars and corner by `data-slot`: they have no role.
- Two guarantees are no longer proved, since only a computed style showed them (row 24): `overscrollContain` keeps the page from scrolling, and `scrollFade` fades the cut edge. A synthetic event does not chain a scroll, and a mask moves no box.
