# Tabs

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-tabs--default | primitives-tabs--default | kept, play moved to Behaviors | 21 |
| primitives-tabs--default | primitives-tabs-behaviors--mounts-only-the-active-panel | play split, one guarantee each | 21, 22 |
| primitives-tabs--default | primitives-tabs-behaviors--names-the-panel-after-its-tab | play split | 21, 22 |
| primitives-tabs--default | primitives-tabs-behaviors--selects-a-tab-on-click | play split; data-active mirrors dropped | 21, 22, 25 |
| primitives-tabs--underline | primitives-tabs-variants--list-underline | moved, named part then value | 1, 14 |
| primitives-tabs--underline | primitives-tabs-behaviors--underlines-the-selected-tab | play moved | 21 |
| primitives-tabs--sizes | primitives-tabs-sizes--list-small | one story per value | 1, 13, 28 |
| primitives-tabs--sizes | primitives-tabs-sizes--list-large | one story per value (new value) | 28 |
| primitives-tabs--sizes | primitives-tabs-sizes--tab-large | one story per value | 1, 13 |
| primitives-tabs--sizes | primitives-tabs-behaviors--tab-size-overrides-the-list-size | play moved, data-size mirrors dropped | 21, 25 |
| primitives-tabs--with-icons | primitives-tabs-layouts--icon-before-label | moved, renamed | 1, 14 |
| primitives-tabs--icon-only | primitives-tabs-layouts--without-label | moved, renamed | 1, 14 |
| primitives-tabs--full-width | primitives-tabs-layouts--full-width-list | moved, renamed | 1, 14 |
| primitives-tabs--vertical | primitives-tabs-layouts--list-beside-panel | moved, renamed | 1, 14 |
| primitives-tabs--vertical | primitives-tabs-behaviors--places-the-list-beside-the-panel | play split; data-orientation mirror dropped | 21, 22, 25 |
| primitives-tabs--vertical | primitives-tabs-behaviors--up-and-down-arrows-move-focus-when-vertical | play split | 21, 22 |
| primitives-tabs--disabled-tab | primitives-tabs-states--disabled-tab | moved | 1 |
| primitives-tabs--disabled-tab | primitives-tabs-behaviors--disabled-tab-stays-reachable-by-keyboard | play split | 21, 22 |
| primitives-tabs--disabled-tab | primitives-tabs-behaviors--disabled-tab-ignores-enter-and-space | play split | 21, 22 |
| primitives-tabs--disabled-tab | primitives-tabs-behaviors--disabled-tab-ignores-clicks | play split; pointer-events computed style replaced by a fired click | 21, 22, 24 |
| primitives-tabs--activate-on-focus | primitives-tabs-behaviors--selects-a-tab-as-focus-moves-to-it | moved, renamed | 1, 15 |
| primitives-tabs--stop-focus-at-ends | primitives-tabs-behaviors--stops-focus-at-the-ends-without-loop | moved, renamed | 1, 15 |
| primitives-tabs--controlled | primitives-tabs-behaviors--keeps-its-tab-when-controlled | moved, renamed | 1, 15, 27 |
| primitives-tabs--keep-mounted | primitives-tabs-behaviors--keeps-hidden-panels-mounted | moved, renamed; hidden attributes dropped | 1, 15, 25 |
| primitives-tabs--first-enabled-tab-by-default | primitives-tabs-behaviors--selects-the-first-enabled-tab-by-default | moved, back in the sidebar | 1, 8 |
| primitives-tabs--indicator-follows-active-tab | primitives-tabs-behaviors--moves-the-indicator-to-the-selected-tab | moved, renamed | 1, 8, 15 |
| primitives-tabs--panel-in-tab-order | primitives-tabs-behaviors--tab-moves-focus-from-the-list-to-the-panel | moved, renamed | 1, 8, 15 |
| primitives-tabs--arrow-keys-move-focus | primitives-tabs-behaviors--arrow-keys-move-focus-without-selecting | moved, renamed | 1, 8, 15 |
| primitives-tabs--home-and-end-keys | primitives-tabs-behaviors--home-and-end-move-to-the-first-and-last-tab | moved, renamed | 1, 8, 15 |
| primitives-tabs--enter-or-space-selects | primitives-tabs-behaviors--selects-the-focused-tab-on-enter | split, one key each | 22 |
| primitives-tabs--enter-or-space-selects | primitives-tabs-behaviors--selects-the-focused-tab-on-space | split, one key each | 22 |
| primitives-tabs--focus-loops | primitives-tabs-behaviors--focus-wraps-around-the-ends | moved, renamed | 1, 8, 15 |
| primitives-tabs--focus-ring | primitives-tabs-behaviors--shows-focus-ring-from-keyboard | moved, renamed | 1, 8, 15 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 20 | 33 |
| Plays | 17 | 23 |
| Tests per theme | 20 | 33 |
| Flip proof | — | 23 of 23 proved |

## Not adjusted

- `ShowsFocusRingFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).
- `UnderlinesTheSelectedTab` and `MovesTheIndicatorToTheSelectedTab` find the indicator by `data-slot`: it has no role.
