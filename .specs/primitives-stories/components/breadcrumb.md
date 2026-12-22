# breadcrumb

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-breadcrumb-behaviors--lists-levels-in-a-breadcrumb-landmark | primitives-breadcrumb-behaviors--lists-levels-in-a-breadcrumb-landmark | kept | — |
| primitives-breadcrumb-behaviors--uses-the-given-label-instead-of-breadcrumb | primitives-breadcrumb-behaviors--uses-the-given-label-instead-of-breadcrumb | kept | — |
| primitives-breadcrumb-behaviors--marks-only-the-current-page | primitives-breadcrumb-behaviors--marks-only-the-current-page | kept | — |
| primitives-breadcrumb-behaviors--separators-are-hidden-from-assistive-technology | primitives-breadcrumb-behaviors--separators-are-hidden-from-assistive-technology | renders slash separators and finds them by text in place of `data-slot` | 23 |
| primitives-breadcrumb-behaviors--ellipsis-is-hidden-from-assistive-technology | primitives-breadcrumb-behaviors--ellipsis-is-hidden-from-assistive-technology | kept | — |
| primitives-breadcrumb-behaviors--ellipsis-menu-lists-the-hidden-levels | primitives-breadcrumb-behaviors--ellipsis-menu-lists-the-hidden-levels | menu cleanup moved out of the play, so the listed level is the last assertion | weak |
| primitives-breadcrumb-behaviors--button-levels-report-the-level-clicked | primitives-breadcrumb-behaviors--button-levels-report-the-level-clicked | the reported level asserted last | weak |
| primitives-breadcrumb-behaviors--tab-visits-levels-in-order | primitives-breadcrumb-behaviors--tab-visits-levels-in-order | the visited order is one assertion, last | weak |
| primitives-breadcrumb-behaviors--wraps-onto-several-lines-when-narrow | primitives-breadcrumb-behaviors--wraps-onto-several-lines-when-narrow | kept | — |
| primitives-breadcrumb--default | primitives-breadcrumb--default | kept | — |
| primitives-breadcrumb-layouts--without-page | primitives-breadcrumb-layouts--without-page | kept | — |
| primitives-breadcrumb-layouts--slash-between-levels | primitives-breadcrumb-layouts--slash-between-levels | kept | — |
| primitives-breadcrumb-layouts--ellipsis-in-menu | primitives-breadcrumb-layouts--ellipsis-in-menu | kept | — |
| primitives-breadcrumb-layouts--ellipsis-without-menu | primitives-breadcrumb-layouts--ellipsis-without-menu | kept | — |
| primitives-breadcrumb-layouts--wrapped-in-narrow-column | primitives-breadcrumb-layouts--wrapped-in-narrow-column | kept | — |

Every file: packages imported before the preview, meta keys in the order of the brief.

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 15 | 15 |
| Plays | 9 | 9 |
| Tests per theme | 15 | 15 |
| Flip proof | not run | 9 of 9 proved |

## Not adjusted

- `EllipsisIsHiddenFromAssistiveTechnology` is kept: the component documents the ellipsis as hidden.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| accessibility | packages/primitives/src/components/breadcrumb.tsx:113 | The `sr-only` "More" sits inside an `aria-hidden` span (line 106) and is never read. |
