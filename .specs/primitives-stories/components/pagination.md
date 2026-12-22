# Pagination

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-pagination--default | primitives-pagination--default | kept, play moved to Behaviors | 21 |
| primitives-pagination--default | primitives-pagination-behaviors--names-its-navigation-landmark | play split; data-slot and border color asserts dropped | 21, 22, 24, 25 |
| primitives-pagination--default | primitives-pagination-behaviors--names-the-previous-and-next-links | play split | 21, 22 |
| primitives-pagination--named-landmark | primitives-pagination-behaviors--takes-the-landmark-name-it-is-given | moved, renamed | 1, 15, 25 |
| primitives-pagination--current-page | primitives-pagination-behaviors--marks-only-the-active-page-as-current | moved, renamed; data-active asserts dropped | 1, 15, 25 |
| primitives-pagination--without-ellipsis | primitives-pagination-layouts--without-ellipsis | moved | 1 |
| primitives-pagination--pages-only | primitives-pagination-layouts--without-previous-and-next | moved, renamed | 1, 14 |
| primitives-pagination--previous-and-next-only | primitives-pagination-layouts--without-page-numbers | moved, renamed | 1, 14 |
| primitives-pagination--ellipsis-hidden | primitives-pagination-behaviors--hides-the-ellipsis-from-assistive-technology | moved, renamed | 1, 15 |
| primitives-pagination--as-buttons | primitives-pagination-behaviors--marks-the-current-page-on-a-button | play split | 1, 22, 27 |
| primitives-pagination--as-buttons | primitives-pagination-behaviors--reports-the-page-from-its-buttons | play split, story-only arg | 1, 22, 27 |
| primitives-pagination--text-from-sm | primitives-pagination-behaviors--shows-the-text-beside-the-icons | moved, renamed, back in the sidebar | 1, 8, 14 |
| primitives-pagination--icon-only-below-sm | primitives-pagination-behaviors--shows-only-the-icons-on-a-narrow-screen | moved, renamed, back in the sidebar | 1, 8, 14 |
| (new) | primitives-pagination-sizes--link-icon-small | new | 28 |
| (new) | primitives-pagination-sizes--link-icon-large | new | 28 |
| (new) | primitives-pagination-sizes--link-icon-extra-large | new | 28 |
| (new) | primitives-pagination-sizes--link-default | new | 28 |
| (new) | primitives-pagination-sizes--link-small | new | 28 |
| (new) | primitives-pagination-sizes--link-large | new | 28 |
| (new) | primitives-pagination-sizes--link-extra-large | new | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 10 | 20 |
| Plays | 7 | 9 |
| Tests per theme | 10 | 20 |
| Flip proof | — | 9 of 9 proved |

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/pagination.tsx:53 | `size` accepts every Button size with no documented list for a page link. |
| API | packages/primitives/src/components/pagination.tsx:70 | With `render`, `isActive` and `size` change no look; the caller must repeat them on the rendered element. |
| API | packages/primitives/src/components/pagination.tsx:91 | `PaginationPrevious` and `PaginationNext` have no disabled state for the first and last page. |
