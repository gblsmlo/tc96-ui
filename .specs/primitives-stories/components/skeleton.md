# skeleton

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-skeleton--default | primitives-skeleton--default | kept, no play | 21 |
| primitives-skeleton--default | primitives-skeleton-behaviors--adds-no-role-or-text | play; tag name, corner radius and background colour assertions dropped | 21, 24 |
| primitives-skeleton--circle | primitives-skeleton-variants--circle | moved, one shape; corner radius assertions dropped | 1, 13, 24 |
| primitives-skeleton--circle | primitives-skeleton-variants--rounded-top | the second shape, split off | 13 |
| primitives-skeleton--block | primitives-skeleton-sizes--block | moved | 1, 12 |
| primitives-skeleton--text-lines | primitives-skeleton-layouts--stacked-lines | moved, renamed | 1, 14 |
| primitives-skeleton--profile-row | primitives-skeleton-layouts--avatar-beside-lines | moved, renamed; `background-attachment` assertion dropped | 1, 14, 24 |
| primitives-skeleton--media-card | primitives-skeleton-layouts--block-above-lines | moved, renamed | 1, 14 |
| primitives-skeleton--no-size-of-its-own | primitives-skeleton-behaviors--has-no-height-of-its-own | moved, renamed, back in the sidebar | 8, 15 |
| primitives-skeleton--highlight-sweeps | primitives-skeleton-behaviors--keeps-its-highlight-moving | running animation in place of computed style; gradient, duration and easing dropped | 8, 24 |
| primitives-skeleton--highlight-follows-theme | removed | asserted computed colours only | 24 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 9 | 10 |
| Plays | 6 | 3 |
| Tests per theme | 9 | 10 |
| Flip proof | not run | 3 of 3 proved |

## Not adjusted

- `skeletonIn` uses `querySelector`: the skeleton has no role and no text.
- No longer proved (row 24): the default corner radius and colour, the highlight colour per theme, and the one sweep shared across skeletons (`background-attachment: fixed`).

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| accessibility | packages/primitives/src/components/skeleton.tsx:13 | The highlight keeps moving under `prefers-reduced-motion`: no `motion-reduce:animate-none`, and the doc comment does not mention it. |
| API | packages/primitives/src/components/skeleton.tsx:4 | The doc comment asks for a size through `className` and lists none. |
