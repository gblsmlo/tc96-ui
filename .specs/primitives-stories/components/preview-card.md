# PreviewCard

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-previewcard--default | primitives-previewcard--default | kept, play moved out | 21 |
| primitives-previewcard--default | primitives-previewcard-behaviors--opens-on-hover | split from the Default play | 21, 22 |
| primitives-previewcard--default | primitives-previewcard-behaviors--adds-no-popup-attributes-to-the-link | split | 22 |
| primitives-previewcard--default | primitives-previewcard-behaviors--sits-centered-under-the-link | split; boxes instead of `data-side` and `data-align` | 22, 25 |
| primitives-previewcard--with-avatar | primitives-previewcard-layouts--with-avatar | moved | 1 |
| primitives-previewcard--title-only | primitives-previewcard-layouts--without-description | moved, renamed | 1, 14 |
| primitives-previewcard--as-button | primitives-previewcard-layouts--button-as-trigger | moved, renamed | 1, 14 |
| primitives-previewcard--in-text | primitives-previewcard-layouts--in-text | moved | 1 |
| primitives-previewcard--shared-popup | primitives-previewcard-layouts--shared-popup | moved, play moved out | 1, 21 |
| primitives-previewcard--shared-popup | primitives-previewcard-behaviors--shows-the-preview-of-the-hovered-link | play moved | 15, 21 |
| primitives-previewcard--waits-for-delay | primitives-previewcard-behaviors--waits-for-its-delay-before-opening | times the opening instead of sleeping | 15 |
| primitives-previewcard--closes-when-pointer-leaves | primitives-previewcard-behaviors--closes-when-pointer-leaves | moved, back in the sidebar | 1, 8 |
| primitives-previewcard--stays-open-over-popup | primitives-previewcard-behaviors--stays-open-while-the-pointer-is-over-it | moved, renamed; a retrying wait that must time out replaces the sleep | 15 |
| primitives-previewcard--opens-on-keyboard-focus | primitives-previewcard-behaviors--opens-on-keyboard-focus | moved, back in the sidebar | 1, 8 |
| primitives-previewcard--closes-when-focus-leaves | primitives-previewcard-behaviors--closes-when-focus-leaves | moved, back in the sidebar | 1, 8 |
| primitives-previewcard--closes-on-escape | primitives-previewcard-behaviors--closes-on-escape | moved, back in the sidebar | 1, 8 |
| primitives-previewcard--closes-on-outside-press | primitives-previewcard-behaviors--closes-on-outside-press | moved, back in the sidebar | 1, 8 |
| (new) | primitives-previewcard-layouts--aligned-to-start | `align` value | 28 |
| (new) | primitives-previewcard-layouts--aligned-to-end | `align` value | 28 |
| (new) | primitives-previewcard-layouts--anchored-to-another-element | `anchor` had no story | 28 |
| (new) | primitives-previewcard-behaviors--lines-up-with-its-anchor | `anchor` had no proof | 28 |
| (new) | primitives-previewcard-states--open | condition set by `defaultOpen` | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 13 | 22 |
| Plays | 9 | 12 |
| Tests per theme | 13 | 22 |
| Flip proof | — | 12 of 12 proved |

## Not adjusted

- The popup is found by `data-slot` from its title text: it has no role, by design.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/preview-card.tsx:33 | `PreviewCardPopup` has no `side`, unlike `PopoverPopup` and `TooltipPopup`; the card can only open below. |

## Not covered by the skill

- Proving that something stays open, or waits, over a time window without a sleep: the play waits for the close and expects that wait to time out, and times the opening with `performance.now()`.
