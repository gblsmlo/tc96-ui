# Sheet

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-sheet--default | primitives-sheet--default | kept | — |
| primitives-sheet--left | primitives-sheet-layouts--panel-on-left | moved, renamed by placement | 1, 12, 14 |
| primitives-sheet--top | primitives-sheet-layouts--panel-on-top | moved, renamed by placement | 1, 12, 14 |
| primitives-sheet--bottom | primitives-sheet-layouts--panel-on-bottom | moved, renamed by placement | 1, 12, 14 |
| primitives-sheet--inset | primitives-sheet-variants--inset | moved | 1 |
| primitives-sheet--bare-footer | primitives-sheet-variants--footer-bare | moved, part then value | 1, 12, 14 |
| primitives-sheet--without-description | primitives-sheet-layouts--without-description | moved | 1 |
| primitives-sheet--without-panel | primitives-sheet-layouts--without-panel | moved | 1 |
| primitives-sheet--without-footer | primitives-sheet-layouts--without-footer | moved | 1 |
| primitives-sheet--without-close-button | primitives-sheet-layouts--without-close-button | moved | 1 |
| primitives-sheet--scrolling-panel | primitives-sheet-layouts--scrolling-panel | moved | 1 |
| primitives-sheet--detached-trigger | primitives-sheet-layouts--detached-trigger | moved | 1 |
| primitives-sheet--opens-from-trigger | primitives-sheet-behaviors--opens-from-trigger | moved, back in the sidebar | 1, 8, 27 |
| primitives-sheet--named-by-title | primitives-sheet-behaviors--takes-its-name-from-the-title | split | 22 |
| primitives-sheet--named-by-title | primitives-sheet-behaviors--takes-its-description-from-the-description | split | 22 |
| primitives-sheet--focus-stays-inside | primitives-sheet-behaviors--focus-stays-inside | moved, back in the sidebar | 1, 8 |
| primitives-sheet--focus-stays-inside | primitives-sheet-behaviors--focus-moves-inside-on-open | split: initial focus | 22 |
| primitives-sheet--outside-press | primitives-sheet-behaviors--closes-on-outside-press | moved, renamed, presses a point instead of a data-slot | 15, 23 |
| primitives-sheet--escape-restores-focus | primitives-sheet-behaviors--closes-on-escape | split | 22 |
| primitives-sheet--escape-restores-focus | primitives-sheet-behaviors--returns-focus-to-trigger-on-escape | split | 15, 22 |
| primitives-sheet--close-restores-focus | primitives-sheet-behaviors--closes-from-close-button | split | 22 |
| primitives-sheet--close-restores-focus | primitives-sheet-behaviors--returns-focus-to-trigger-on-close-button | split | 15, 22 |
| primitives-sheet--hides-close-button | primitives-sheet-behaviors--leaves-out-close-button-when-turned-off | moved, renamed | 15 |
| primitives-sheet--long-title-clears-close-button | primitives-sheet-behaviors--long-title-clears-close-button | moved, heading found by role | 1, 23 |
| primitives-sheet--long-title-clears-close-button | primitives-sheet-layouts--long-title | look of the arrangement | 28 |
| primitives-sheet--action-keeps-open | primitives-sheet-behaviors--action-leaves-it-open | moved, renamed | 15, 27 |
| primitives-sheet--cancel-closes | primitives-sheet-behaviors--cancel-closes | moved, back in the sidebar | 1, 8 |
| primitives-sheet--right-spans-height | primitives-sheet-behaviors--spans-height-on-the-right | moved, renamed | 15 |
| primitives-sheet--left-spans-height | primitives-sheet-behaviors--spans-height-on-the-left | moved, renamed | 15 |
| primitives-sheet--mobile-gap | primitives-sheet-behaviors--leaves-a-strip-of-page-on-mobile | moved, renamed | 15 |
| primitives-sheet--top-spans-width | primitives-sheet-behaviors--spans-width-on-top | moved, renamed | 15 |
| primitives-sheet--bottom-spans-width | primitives-sheet-behaviors--spans-width-on-bottom | moved, renamed | 15 |
| primitives-sheet--tall-top | primitives-sheet-behaviors--stops-short-of-the-bottom-when-tall-on-top | moved, renamed, scroll proved by boxes | 15, 23 |
| primitives-sheet--footer-bottom | primitives-sheet-behaviors--keeps-the-footer-at-the-bottom | moved, renamed, finds buttons instead of the footer slot | 15, 23 |
| primitives-sheet--panel-scrolls-inside | primitives-sheet-behaviors--scrolls-only-the-panel | moved, renamed, scrolls and compares boxes | 15, 23 |
| primitives-sheet--scroll-fade | removed | only read the computed mask; `ScrollingPanel` keeps the look | 24 |
| primitives-sheet--scroll-fade-off | primitives-sheet-variants--panel-without-scroll-fade | moved, renamed; the play only read a computed mask | 14, 24 |
| primitives-sheet--inset-wide | primitives-sheet-behaviors--inset-floats-clear-of-the-edges | moved, renamed; corner radius assertion removed | 15, 24 |
| primitives-sheet--inset-tall-top | primitives-sheet-behaviors--inset-keeps-its-gap-when-tall | moved, renamed | 15 |
| primitives-sheet--inset-mobile | primitives-sheet-behaviors--inset-stays-flush-on-mobile | moved, renamed; corner radius assertion removed | 15, 24 |
| primitives-sheet--detached-trigger-opens | primitives-sheet-behaviors--detached-trigger-opens-it | moved, also asserts focus return | 15 |
| (new) | primitives-sheet-states--open | condition set by `defaultOpen` | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 36 | 41 |
| Plays | 24 | 26 |
| Tests per theme | 36 | 41 |
| Flip proof | — | 26 of 26 proved |

## Not adjusted

- The scroll fade and the inset corner radius have no assertion left: looks read only by computed style (row 24).
- `ClosesOnOutsidePress` presses the point (5, 5): the backdrop and viewport have no role.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/sheet.tsx:11 | Export `SheetCreateHandle`, as `dialog.tsx` does with `DialogCreateHandle`; a detached trigger needs `SheetPrimitive.createHandle`. |
