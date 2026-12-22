# Dialog

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-dialog--default | primitives-dialog--default | kept, play moved out | 21 |
| primitives-dialog--default | primitives-dialog-behaviors--opens-from-trigger | split from the Default play | 21, 22 |
| primitives-dialog--default | primitives-dialog-behaviors--takes-its-name-from-the-title | split from the Default play | 22 |
| primitives-dialog--default | primitives-dialog-behaviors--takes-its-description-from-the-description | split from the Default play | 22 |
| primitives-dialog--without-description | primitives-dialog-layouts--without-description | moved | 1 |
| primitives-dialog--without-panel | primitives-dialog-layouts--without-panel | moved | 1 |
| primitives-dialog--without-footer | primitives-dialog-layouts--without-footer | moved | 1 |
| primitives-dialog--bare-footer | primitives-dialog-variants--footer-bare | moved, part then value | 1, 12, 14 |
| primitives-dialog--without-close-button | primitives-dialog-layouts--without-close-button | moved, play moved out | 1, 21 |
| primitives-dialog--without-close-button | primitives-dialog-behaviors--leaves-out-close-button-when-turned-off | play moved | 21 |
| primitives-dialog--scrolling-panel | primitives-dialog-layouts--scrolling-panel | moved, play moved out | 1, 21 |
| primitives-dialog--scrolling-panel | primitives-dialog-behaviors--scrolls-only-the-panel | play moved; scroll proved by boxes, fade mask assertion removed | 21, 23, 24 |
| primitives-dialog--scroll-fade-off | primitives-dialog-variants--panel-without-scroll-fade | moved, renamed; the play only read a computed mask | 12, 14, 24 |
| primitives-dialog--detached-trigger | primitives-dialog-layouts--detached-trigger | moved, play moved out | 1, 21 |
| primitives-dialog--detached-trigger | primitives-dialog-behaviors--detached-trigger-opens-it | play moved, also asserts focus return | 21 |
| primitives-dialog--nested | primitives-dialog-layouts--nested | moved, play moved out; parent opens by prop | 1, 21 |
| primitives-dialog--nested | primitives-dialog-behaviors--escape-closes-only-the-nested-dialog | play moved | 15, 21 |
| primitives-dialog--focus-stays-inside | primitives-dialog-behaviors--focus-stays-inside | moved, back in the sidebar | 1, 8 |
| primitives-dialog--focus-stays-inside | primitives-dialog-behaviors--focus-moves-inside-on-open | split: initial focus | 22 |
| primitives-dialog--closes-on-outside-press | primitives-dialog-behaviors--closes-on-outside-press | moved, presses a point instead of a data-slot | 1, 8, 23 |
| primitives-dialog--escape-restores-focus | primitives-dialog-behaviors--closes-on-escape | split | 22 |
| primitives-dialog--escape-restores-focus | primitives-dialog-behaviors--returns-focus-to-trigger-on-escape | split | 15, 22 |
| primitives-dialog--close-button-restores-focus | primitives-dialog-behaviors--closes-from-close-button | split | 22 |
| primitives-dialog--close-button-restores-focus | primitives-dialog-behaviors--returns-focus-to-trigger-on-close-button | split | 15, 22 |
| primitives-dialog--action-keeps-open | primitives-dialog-behaviors--action-leaves-it-open | moved, renamed, story-only arg | 1, 15, 27 |
| primitives-dialog--cancel-closes | primitives-dialog-behaviors--cancel-closes | moved, back in the sidebar | 1, 8 |
| primitives-dialog--bottom-stick-on-mobile | primitives-dialog-layouts--bottom-edge-on-mobile | look | 1, 14 |
| primitives-dialog--bottom-stick-on-mobile | primitives-dialog-behaviors--spans-bottom-edge-on-mobile | play moved | 15, 23 |
| primitives-dialog--floats-without-bottom-stick | primitives-dialog-layouts--floating-on-mobile | look | 1, 14 |
| primitives-dialog--floats-without-bottom-stick | primitives-dialog-behaviors--floats-inside-margins-on-mobile-when-not-stuck | play moved | 15, 23 |
| (new) | primitives-dialog-states--open | condition set by `defaultOpen` | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 18 | 31 |
| Plays | 14 | 18 |
| Tests per theme | 18 | 31 |
| Flip proof | — | 18 of 18 proved |

## Not adjusted

- The scroll fade has no assertion left: it is a mask look, read only by computed style (row 24).
- `ClosesOnOutsidePress` presses the point (5, 5): the backdrop and viewport have no role.
