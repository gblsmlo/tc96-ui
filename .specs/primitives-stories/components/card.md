# card

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-card-behaviors--title-is-not-a-heading | primitives-card-behaviors--title-is-not-a-heading | kept | — |
| primitives-card-behaviors--renders-a-section-when-given-one | primitives-card-behaviors--renders-a-section-when-given-one | kept | — |
| primitives-card-behaviors--action-sits-beside-the-title | primitives-card-behaviors--action-sits-beside-the-title | kept | — |
| primitives-card-behaviors--focus-moves-from-header-action-to-footer-actions | primitives-card-behaviors--focus-moves-from-header-action-to-footer-actions | kept | — |
| primitives-card--default | primitives-card--default | kept | — |
| primitives-card-layouts--action-beside-title | primitives-card-layouts--action-beside-title | kept | — |
| primitives-card-layouts--borders-between-sections | primitives-card-layouts--borders-between-sections | kept | — |
| primitives-card-layouts--without-panel | primitives-card-layouts--without-panel | kept | — |
| primitives-card-layouts--without-footer | primitives-card-layouts--without-footer | kept | — |
| primitives-card-layouts--actions-in-footer | primitives-card-layouts--actions-in-footer | kept | — |
| primitives-card-sizes--compact | primitives-card-sizes--compact | play removed; guarantee moved to Behaviors | 21, 24 |
| primitives-card-sizes--medium | primitives-card-sizes--medium | play removed; guarantee moved to Behaviors | 21, 24 |
| primitives-card-sizes--comfortable | removed | default density, no story; its 24px is proved by `EachDensitySetsItsInnerSpace` | 17, 21, 24 |
| primitives-card-sizes--nested-keeps-its-own-density | primitives-card-behaviors--nested-card-keeps-its-own-density | moved; boxes in place of computed padding | 12, 21, 24 |
| (new) | primitives-card-behaviors--each-density-sets-its-inner-space | takes the guarantee of the three size plays (rows 21, 24) | — |

Every file: packages imported before the preview, meta keys in the order of the brief.

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 14 | 14 |
| Plays | 8 | 6 |
| Tests per theme | 14 | 14 |
| Flip proof | not run | 6 of 6 proved |

## Not adjusted

- `TitleIsNotAHeading` is kept: it locks the current element of `CardTitle`.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| accessibility | packages/primitives/src/components/card.tsx:185 | `CardTitle` is a `div`, so no heading unless the caller passes `render`. |
