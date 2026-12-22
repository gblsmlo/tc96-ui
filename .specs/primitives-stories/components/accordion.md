# Accordion

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-accordion--default | primitives-accordion--default | kept | — |
| primitives-accordion--stacked-panel-content | primitives-accordion-layouts--stacked-panel-content | moved | 1 |
| primitives-accordion--toggles-on-press | primitives-accordion-behaviors--toggles-on-click | moved, renamed | 1, 8, 15 |
| primitives-accordion--one-open-at-a-time | primitives-accordion-behaviors--keeps-only-one-item-open | moved, renamed | 1, 15 |
| primitives-accordion--multiple-keeps-others-open | primitives-accordion-behaviors--keeps-other-items-open-when-multiple | moved, renamed | 1, 15 |
| primitives-accordion--keyboard-toggle | primitives-accordion-behaviors--toggles-on-enter | split, one key each | 22 |
| primitives-accordion--keyboard-toggle | primitives-accordion-behaviors--toggles-on-space | split, one key each | 22 |
| primitives-accordion--arrow-keys-keep-focus | primitives-accordion-behaviors--arrow-keys-leave-focus-on-the-trigger | moved, renamed | 1, 15 |
| primitives-accordion--focus-ring-on-keyboard | primitives-accordion-behaviors--shows-focus-ring-from-keyboard | moved, renamed | 1, 15 |
| primitives-accordion--trigger-in-heading | primitives-accordion-behaviors--puts-each-trigger-in-a-heading | moved, renamed | 1, 15 |
| primitives-accordion--panel-named-by-trigger | primitives-accordion-behaviors--names-the-panel-after-its-trigger | moved, renamed | 1, 15 |
| primitives-accordion--decorative-chevron | primitives-accordion-behaviors--hides-the-chevron-from-assistive-technology | moved, renamed | 1, 15 |
| primitives-accordion--orientation-only-marks | primitives-accordion-behaviors--arrow-keys-leave-focus-on-the-trigger-when-horizontal | moved, renamed; data-orientation asserts dropped | 1, 15, 25 |
| primitives-accordion--chevron-turns-when-open | removed | asserted only the computed `rotate` of the chevron; `States/Open` shows the look | 24 |
| primitives-accordion--state-attributes | removed | asserted only data attributes | 25 |
| primitives-accordion--closed-panel-attributes | removed | asserted only data attributes; the mounted panel is proved by `KeepsClosedPanelsMounted` | 25 |
| primitives-accordion--default-open | primitives-accordion-states--open | moved, renamed | 1, 14 |
| primitives-accordion--default-open | primitives-accordion-behaviors--opens-the-item-named-by-default-value | play moved | 21 |
| primitives-accordion--controlled-value | primitives-accordion-behaviors--keeps-its-state-when-controlled | moved, renamed | 1, 15 |
| primitives-accordion--item-open-change | primitives-accordion-behaviors--reports-the-open-state-of-an-item | moved, renamed, story-only arg | 1, 15, 27 |
| primitives-accordion--disabled-ignores-press | primitives-accordion-behaviors--disabled-ignores-clicks | split | 22 |
| primitives-accordion--disabled-ignores-press | primitives-accordion-behaviors--disabled-ignores-enter-and-space | split | 22 |
| primitives-accordion--disabled | primitives-accordion-states--disabled | moved, closed; data-disabled asserts dropped | 1, 17, 25 |
| primitives-accordion--disabled-item-ignores-press | primitives-accordion-states--disabled-item | look as a state | 1, 28 |
| primitives-accordion--disabled-item-ignores-press | primitives-accordion-behaviors--disabled-item-ignores-clicks | split | 22 |
| primitives-accordion--disabled-item-ignores-press | primitives-accordion-behaviors--opens-other-items-beside-a-disabled-one | split | 22 |
| primitives-accordion--height-follows-content | primitives-accordion-behaviors--grows-the-panel-to-fit-its-content | moved, renamed; CSS variable assert dropped | 1, 15, 24 |
| primitives-accordion--class-name-on-content-wrapper | primitives-accordion-behaviors--adds-panel-class-name-padding-to-the-content | class asserts replaced by the space below the text | 1, 24 |
| primitives-accordion--keep-mounted | primitives-accordion-behaviors--keeps-closed-panels-mounted | moved, renamed | 1, 15 |
| primitives-accordion--found-by-page-search | primitives-accordion-behaviors--opens-the-item-the-page-search-finds | moved, renamed | 1, 15 |
| primitives-accordion--with-leading-icon | primitives-accordion-layouts--icon-before-label | moved, renamed | 1, 14 |
| primitives-accordion--with-leading-icon | primitives-accordion-behaviors--keeps-the-chevron-at-the-trailing-edge | play moved; asserts on the story's own icon dropped | 21, 25 |
| primitives-accordion--last-item-has-no-border | removed | asserted only a computed border width | 24 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 27 | 29 |
| Plays | 25 | 23 |
| Tests per theme | 27 | 29 |
| Flip proof | — | 23 of 23 proved |

## Not adjusted

- `ShowsFocusRingFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).
- `HidesTheChevronFromAssistiveTechnology` and `KeepsTheChevronAtTheTrailingEdge` find the chevron by `data-slot`: it has no role.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/accordion.tsx:12 | `orientation="horizontal"` is accepted but changes neither the layout nor the keys; drop it from the props or implement it. |
