# badge

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-badge--default | primitives-badge--default | kept | — |
| primitives-badge-behaviors--height-follows-the-size | primitives-badge-behaviors--height-follows-the-size | test ids in place of `data-pixels` query | 23 |
| primitives-badge-behaviors--icon-follows-the-size | primitives-badge-behaviors--icon-follows-the-size | test ids in place of `querySelector` | 23 |
| primitives-badge-behaviors--round-count-is-a-circle | primitives-badge-behaviors--round-count-is-a-circle | kept | — |
| primitives-badge-behaviors--as-link | primitives-badge-behaviors--renders-a-link-when-given-one, primitives-badge-behaviors--shows-focus-ring-from-keyboard, primitives-badge-behaviors--shows-pointer-cursor-on-a-link | split, one guarantee each; `data-slot` assertion removed | 15, 22, 23, 24 |
| primitives-badge-behaviors--rendered-as-button-calls-on-click | primitives-badge-behaviors--rendered-as-button-calls-on-click | kept | — |
| primitives-badge-behaviors--disabled-is-skipped-by-tab | primitives-badge-behaviors--disabled-is-skipped-by-tab | kept | — |
| primitives-badge-layouts--icon-before-label | primitives-badge-layouts--icon-before-label | kept | — |
| primitives-badge-sizes--large | primitives-badge-sizes--large | kept | — |
| primitives-badge-states--disabled | primitives-badge-states--disabled | kept | — |
| primitives-badge-variants--secondary | primitives-badge-variants--secondary | kept | — |
| primitives-badge-variants--outline | primitives-badge-variants--outline | kept | — |
| primitives-badge-variants--destructive | primitives-badge-variants--destructive | kept | — |
| primitives-badge-variants--error-variant | primitives-badge-variants--error-variant | kept | — |
| primitives-badge-variants--info | primitives-badge-variants--info | kept | — |
| primitives-badge-variants--success | primitives-badge-variants--success | kept | — |
| primitives-badge-variants--warning | primitives-badge-variants--warning | kept | — |
| primitives-badge-variants--round | primitives-badge-variants--round | kept | — |

Every file: packages imported before the preview, meta keys in the order of the brief.

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 18 | 20 |
| Plays | 6 | 8 |
| Tests per theme | 18 | 20 |
| Flip proof | not run | 8 of 8 proved |

## Not adjusted

- `ShowsFocusRingFromKeyboard` and `ShowsPointerCursorOnALink` read computed styles: hover and focus looks, pseudo-states addon not installed (#900).
- `Round` is a look set by a documented class (`rounded-full`); the picture was not verified by eye.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/badge/badge.tsx:56 | A round count is set by a class; a `shape` prop would name it. |

## Not covered by the skill

- A pointer cursor proved by computed style: treated as a hover look and kept.
