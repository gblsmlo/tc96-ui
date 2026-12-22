# empty

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-empty--default | primitives-empty--default | kept; play moved to Behaviors | 21 |
| primitives-empty--default | primitives-empty-behaviors--adds-no-heading-or-landmark | split; tag and `data-slot` checks removed | 22, 23 |
| primitives-empty--default | primitives-empty-behaviors--leaves-its-action-reachable-by-tab | split | 22 |
| primitives-empty--without-media | primitives-empty-layouts--without-media | moved | 1 |
| primitives-empty--without-actions | primitives-empty-layouts--without-actions | moved | 1 |
| primitives-empty--title-only | primitives-empty-layouts--title-only | moved | 1 |
| primitives-empty--action-row | primitives-empty-layouts--actions-side-by-side | moved, renamed | 1, 14 |
| primitives-empty--input-in-content | primitives-empty-layouts--input-above-action | moved, renamed | 1, 14 |
| primitives-empty--icon-media | primitives-empty-variants--icon | look prop value | 12, 14 |
| primitives-empty--icon-media | primitives-empty-behaviors--makes-room-for-the-icon-tile | `data-variant`, `aria-hidden` and 36px checks replaced by a comparison | 21, 24, 25 |
| primitives-empty--default-media | removed | asserted only computed background and border; `Default` shows the look | 24 |
| primitives-empty--media-class-name | primitives-empty-behaviors--makes-room-for-the-icon-tile | the `size-12` case is the third tile of the comparison | 8, 24 |
| primitives-empty--part-spacing | primitives-empty-behaviors--spaces-its-parts-apart | moved, renamed; measured from the icon, text and button | 8, 15, 23 |
| primitives-empty--description-only | primitives-empty-layouts--description-only | moved | 1 |
| primitives-empty--description-only | primitives-empty-behaviors--adds-no-space-above-a-description-without-a-title | distance in place of computed margin | 21, 24 |
| primitives-empty--centered-column | primitives-empty-behaviors--holds-its-text-to-a-centered-column | max width and centring by boxes; `text-align` read removed | 8, 24 |
| primitives-empty--fills-flex-parent | primitives-empty-behaviors--fills-its-flex-container | moved, renamed | 8, 15 |
| primitives-empty--link-in-description | primitives-empty-layouts--link-in-description | moved; underline reads removed | 21, 24 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 14 | 16 |
| Plays | 9 | 7 |
| Tests per theme | 14 | 16 |
| Flip proof | — | 7 of 7 proved |

## Not adjusted

- `SpacesItsPartsApart` and `AddsNoSpaceAboveADescriptionWithoutATitle` find the icon with `querySelector('svg')`: it is `aria-hidden` and has no role.
- No longer proved: the two tilted tiles are `aria-hidden` and empty (static attributes of the component); a `size-*` class reaching each of the three layers one by one; the underline of a link in the description.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| bug | packages/primitives/src/components/empty.tsx:92 | `EmptyMedia` spreads `{...props}` on the outer div (line 70) and again on the inner tile (line 92), so an `id` or `aria-label` is duplicated. |
| API | packages/primitives/src/components/empty.tsx:60 | The media has no documented size; a class is the only way, and it has to reach three layers. |
