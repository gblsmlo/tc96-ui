# Collapsible

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-collapsible--default | primitives-collapsible--default | kept, play moved to Behaviors | 21 |
| primitives-collapsible--default | primitives-collapsible-behaviors--toggles-on-click | play split | 21, 22 |
| primitives-collapsible--default | primitives-collapsible-behaviors--points-the-trigger-at-its-panel | play split | 21, 22 |
| primitives-collapsible--default-open | primitives-collapsible-states--open | moved, renamed | 1, 14 |
| primitives-collapsible--default-open | primitives-collapsible-behaviors--opens-by-default-when-asked | play moved | 21 |
| primitives-collapsible--button-trigger | primitives-collapsible-layouts--button-trigger | moved | 1 |
| primitives-collapsible--icon-trigger | primitives-collapsible-layouts--icon-trigger-beside-title | moved, renamed | 1, 14 |
| primitives-collapsible--nested | primitives-collapsible-layouts--nested-panel | moved, renamed | 1, 14 |
| primitives-collapsible--disabled | primitives-collapsible-states--disabled | moved | 1 |
| primitives-collapsible--disabled | primitives-collapsible-behaviors--disabled-ignores-clicks | play split; data-disabled asserts dropped | 21, 22, 25 |
| primitives-collapsible--disabled | primitives-collapsible-behaviors--disabled-ignores-enter-and-space | play split | 21, 22 |
| primitives-collapsible--controlled | primitives-collapsible-behaviors--keeps-its-state-when-controlled | moved, renamed | 1, 15 |
| primitives-collapsible--keep-mounted | primitives-collapsible-behaviors--keeps-the-closed-panel-mounted | moved, renamed | 1, 15 |
| primitives-collapsible--hidden-until-found | primitives-collapsible-behaviors--opens-when-the-page-search-finds-its-content | moved, renamed | 1, 15 |
| primitives-collapsible--keyboard-toggle | primitives-collapsible-behaviors--toggles-on-enter | split, one key each | 22 |
| primitives-collapsible--keyboard-toggle | primitives-collapsible-behaviors--toggles-on-space | split, one key each | 22 |
| primitives-collapsible--state-attributes | removed | asserted only data attributes | 25 |
| primitives-collapsible--height-follows-content | primitives-collapsible-behaviors--grows-the-panel-to-fit-its-content | moved, renamed; CSS variable assert dropped | 1, 15, 24 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 12 | 17 |
| Plays | 9 | 11 |
| Tests per theme | 12 | 17 |
| Flip proof | — | 11 of 11 proved |
