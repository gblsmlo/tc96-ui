# ToggleGroup

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-togglegroup--default | primitives-togglegroup--default | kept | — |
| primitives-togglegroup--outline | primitives-togglegroup-variants--outline | moved | 1 |
| primitives-togglegroup--size-sm | primitives-togglegroup-sizes--small | moved, full size name | 1, 14 |
| primitives-togglegroup--size-lg | primitives-togglegroup-sizes--large | moved, full size name | 1, 14 |
| primitives-togglegroup--disabled | primitives-togglegroup-states--disabled | moved | 1 |
| primitives-togglegroup--disabled-item | primitives-togglegroup-states--disabled-item | moved | 1 |
| primitives-togglegroup--with-text | primitives-togglegroup-layouts--icon-before-label | moved, renamed | 1, 14 |
| primitives-togglegroup--text-only | primitives-togglegroup-layouts--without-icon | moved, renamed | 1, 14 |
| primitives-togglegroup--with-separators | primitives-togglegroup-layouts--separators-between-items | moved, renamed | 1, 14 |
| primitives-togglegroup--vertical-outline | primitives-togglegroup-layouts--stacked-items | two differences: the layout; the look is `Outline`. `outline` stays because vertical does not show without it | 1, 13 |
| primitives-togglegroup--multiple | removed | a behaviour with no look: looks like `Default`; `PressesSeveralItemsWhenMultiple` proves it | 12 |
| primitives-togglegroup--toolbar | primitives-togglegroup-layouts--tooltip-on-each-item | moved, renamed; `size="sm"` dropped, the composition differs by the tooltips | 1, 13, 14 |
| primitives-togglegroup--named-group-of-toggle-buttons | primitives-togglegroup-behaviors--names-the-group-of-toggle-buttons | moved, renamed | 1, 21 |
| primitives-togglegroup--click-presses-one-item | primitives-togglegroup-behaviors--presses-only-the-clicked-item | moved, renamed | 15, 27 |
| primitives-togglegroup--click-on-pressed-item-clears | primitives-togglegroup-behaviors--releases-the-pressed-item-on-click | moved, renamed | 15, 27 |
| primitives-togglegroup--multiple-presses-several | primitives-togglegroup-behaviors--presses-several-items-when-multiple | split: press | 22 |
| primitives-togglegroup--multiple-presses-several | primitives-togglegroup-behaviors--releases-only-the-clicked-item-when-multiple | split: release | 22 |
| primitives-togglegroup--controlled-value-wins | primitives-togglegroup-behaviors--keeps-its-value-when-controlled | `value` arg in place of the `ViewSwitcher` helper (dropped) | 6, 15 |
| primitives-togglegroup--one-tab-stop | primitives-togglegroup-behaviors--is-a-single-tab-stop | split: one Tab stop | 22 |
| primitives-togglegroup--one-tab-stop | primitives-togglegroup-behaviors--returns-focus-to-the-last-item-on-shift-tab | split: focus memory | 22 |
| primitives-togglegroup--arrow-keys-move-focus-only | primitives-togglegroup-behaviors--moves-focus-without-pressing | split | 22 |
| primitives-togglegroup--arrow-keys-move-focus-only | primitives-togglegroup-behaviors--uses-left-and-right-arrows-when-horizontal | split | 22 |
| primitives-togglegroup--arrow-keys-move-focus-only | primitives-togglegroup-behaviors--jumps-to-the-ends-with-home-and-end | split | 22 |
| primitives-togglegroup--arrow-keys-wrap | primitives-togglegroup-behaviors--wraps-focus-at-the-ends | renamed | 15 |
| primitives-togglegroup--loop-focus-off | primitives-togglegroup-behaviors--stops-at-the-ends-without-loop-focus | renamed | 14 |
| primitives-togglegroup--vertical-uses-up-and-down | primitives-togglegroup-behaviors--uses-up-and-down-arrows-when-vertical | renamed; `data-orientation` dropped | 15, 25 |
| primitives-togglegroup--disabled-item-skipped | primitives-togglegroup-behaviors--disabled-item-is-skipped-by-arrow-keys | the click on a natively disabled button dropped (proves nothing) | 15 |
| primitives-togglegroup--disabled-group | primitives-togglegroup-behaviors--disabled-is-skipped-by-tab | proved by where Tab lands | 15 |
| primitives-togglegroup--items-take-group-look | primitives-togglegroup-behaviors--gives-its-size-to-an-item-that-sets-another | heights compared; `data-variant`/`data-size` dropped | 24, 25 |
| primitives-togglegroup--outline-joins-items | primitives-togglegroup-behaviors--joins-its-items-when-outline | bounding boxes; radius and border width dropped | 24 |
| primitives-togglegroup--default-variant-gap | primitives-togglegroup-behaviors--spaces-its-items-apart-by-default | comparison in place of 2px | 24 |
| primitives-togglegroup--vertical-layout-by-variant | primitives-togglegroup-behaviors--stacks-its-items-when-vertical-and-outline | the half that locked in the bug below dropped | 22 |
| primitives-togglegroup--separators-skipped-by-arrow-keys | primitives-togglegroup-behaviors--arrow-keys-pass-over-separators | renamed | 15 |
| primitives-togglegroup--items-inside-tooltip-triggers | primitives-togglegroup-behaviors--presses-an-item-that-has-a-tooltip | split: press; popup found by text | 22, 23 |
| primitives-togglegroup--items-inside-tooltip-triggers | primitives-togglegroup-behaviors--arrow-keys-move-through-items-with-tooltips | split: focus | 22 |
| (new) | primitives-togglegroup-behaviors--presses-the-focused-item-with-space | keyboard press, not proved before | 28 |
| (new) | primitives-togglegroup-behaviors--presses-the-focused-item-with-enter | keyboard press, not proved before | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 30 | 36 |
| Plays | 18 | 25 |
| Tests per theme | 30 passed | 36 passed |
| Flip proof | — | 25 of 25 proved |

## Not adjusted

- That the group `variant` wins over the item's `variant` has no proof left: the only difference is border and colour, and `data-variant` mirrors the prop (rows 24, 25).

## Component suggestions

| Kind | file:line | Suggestion |
| --- | --- | --- |
| bug | packages/primitives/src/components/toggle-group.tsx:47 | With `variant="default"`, `orientation="vertical"` adds no `flex-col`: the items stay side by side while the arrow keys are Up and Down. The old `VerticalLayoutByVariant` asserted this; that assertion is gone. |

## Not covered by the skill

- A vertical layout that only shows with a second prop because of a bug: `StackedItems` sets `orientation` and `variant="outline"`.
