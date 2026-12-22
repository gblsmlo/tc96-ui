# Drawer

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-drawer--default | primitives-drawer--default | kept | — |
| primitives-drawer--right | primitives-drawer-layouts--panel-on-right | moved, renamed by placement | 1, 12, 14 |
| primitives-drawer--left | primitives-drawer-layouts--panel-on-left | moved, renamed by placement | 1, 12, 14 |
| primitives-drawer--top | primitives-drawer-layouts--panel-on-top | moved, renamed by placement | 1, 12, 14 |
| primitives-drawer--straight | primitives-drawer-variants--straight | moved | 1 |
| primitives-drawer--inset | primitives-drawer-variants--inset | moved | 1 |
| primitives-drawer--bare-footer | primitives-drawer-variants--footer-bare | moved, part then value | 1, 12, 14 |
| primitives-drawer--without-bar | primitives-drawer-layouts--without-bar | moved | 1 |
| primitives-drawer--with-close-button | primitives-drawer-layouts--with-close-button | moved | 1 |
| primitives-drawer--without-description | primitives-drawer-layouts--without-description | moved | 1 |
| primitives-drawer--without-panel | primitives-drawer-layouts--without-panel | moved | 1 |
| primitives-drawer--without-footer | primitives-drawer-layouts--without-footer | moved | 1 |
| primitives-drawer--scrolling-panel | primitives-drawer-layouts--scrolling-panel | moved | 1 |
| primitives-drawer--nested | primitives-drawer-layouts--nested | moved | 1 |
| primitives-drawer--detached-trigger | primitives-drawer-layouts--detached-trigger | moved | 1 |
| primitives-drawer--snap-points | primitives-drawer-layouts--resting-at-snap-point | moved, renamed | 1, 14 |
| primitives-drawer--menu | primitives-drawer-layouts--menu | moved; neutral record actions | 1 |
| primitives-drawer--menu-rows | primitives-drawer-layouts--menu-with-icons | moved, renamed; song data replaced by the neutral record actions | 1, 14 |
| (new) | primitives-drawer-layouts--with-swipe-area | `DrawerSwipeArea` had no story | 28 |
| (new) | primitives-drawer-variants--panel-without-scroll-fade | `DrawerPanel scrollFade={false}` | 28 |
| (new) | primitives-drawer-variants--menu-checkbox-item-switch | look prop of a part, was only inside `MenuRows` | 28 |
| (new) | primitives-drawer-variants--menu-item-destructive | look prop of a part, was only inside `MenuRows` | 28 |
| (new) | primitives-drawer-states--open | condition the component ships | 28 |
| (new) | primitives-drawer-states--disabled-menu-item | condition the component ships | 28 |
| (new) | primitives-drawer-states--disabled-menu-checkbox-item | condition the component ships | 28 |
| (new) | primitives-drawer-states--disabled-menu-radio-item | condition the component ships | 28 |
| primitives-drawer--opens-from-trigger | primitives-drawer-behaviors--opens-from-trigger | moved, back in the sidebar | 1, 8 |
| primitives-drawer--named-by-title | primitives-drawer-behaviors--takes-its-name-from-the-title | split | 22 |
| primitives-drawer--named-by-title | primitives-drawer-behaviors--takes-its-description-from-the-description | split | 22 |
| primitives-drawer--focus-moves-to-popup | primitives-drawer-behaviors--focus-moves-to-the-popup-on-open | moved, renamed | 15 |
| primitives-drawer--focus-stays-inside | primitives-drawer-behaviors--focus-stays-inside | moved, back in the sidebar | 1, 8 |
| primitives-drawer--outside-press | primitives-drawer-behaviors--closes-on-outside-press | moved, renamed, presses a point instead of a data-slot | 15, 23 |
| primitives-drawer--escape-restores-focus | primitives-drawer-behaviors--closes-on-escape | split | 22 |
| primitives-drawer--escape-restores-focus | primitives-drawer-behaviors--returns-focus-to-trigger-on-escape | split | 15, 22 |
| primitives-drawer--close-button-is-opt-in | primitives-drawer-behaviors--leaves-out-the-close-button-by-default | moved, renamed | 15 |
| primitives-drawer--close-restores-focus | primitives-drawer-behaviors--closes-from-close-button | split | 22 |
| primitives-drawer--close-restores-focus | primitives-drawer-behaviors--returns-focus-to-trigger-on-close-button | split | 15, 22 |
| primitives-drawer--action-keeps-open | primitives-drawer-behaviors--action-leaves-it-open | moved, renamed | 15, 27 |
| primitives-drawer--cancel-closes | primitives-drawer-behaviors--cancel-closes | moved, back in the sidebar | 1, 8 |
| primitives-drawer--swipe-down-closes | primitives-drawer-behaviors--closes-on-swipe-down | moved, renamed | 15 |
| primitives-drawer--panel-drag-stays | primitives-drawer-behaviors--stays-open-when-the-panel-is-dragged | moved, renamed | 15 |
| (new) | primitives-drawer-behaviors--closes-on-swipe-from-the-panel-when-selection-is-off | `allowSelection={false}` had no proof | 28 |
| primitives-drawer--swipe-direction | primitives-drawer-behaviors--closes-on-swipe-toward-its-edge | swipes the drawer instead of reading the direction attribute | 25 |
| (new) | primitives-drawer-behaviors--opens-on-swipe-from-the-edge | `DrawerSwipeArea` had no proof | 28 |
| primitives-drawer--bottom-spans-width | primitives-drawer-behaviors--spans-width-at-the-bottom | moved, renamed; corner radius assertions removed | 15, 24 |
| primitives-drawer--top-spans-width | primitives-drawer-behaviors--spans-width-on-top | moved, renamed | 15 |
| primitives-drawer--right-spans-height | primitives-drawer-behaviors--spans-height-on-the-right | moved, renamed | 15 |
| primitives-drawer--left-spans-height | primitives-drawer-behaviors--spans-height-on-the-left | moved, renamed | 15 |
| primitives-drawer--mobile-gap | primitives-drawer-behaviors--leaves-a-strip-of-page-on-mobile | moved, renamed | 15 |
| primitives-drawer--straight-square | removed | only read the computed corner radius; `Straight` keeps the look | 24 |
| primitives-drawer--inset-wide | primitives-drawer-behaviors--inset-floats-clear-of-the-edges | moved, renamed; corner radius assertion removed | 15, 24 |
| primitives-drawer--inset-mobile | primitives-drawer-behaviors--inset-stays-flush-on-mobile | moved, renamed; corner radius assertion removed | 15, 24 |
| primitives-drawer--bar-hidden | primitives-drawer-behaviors--hides-the-drag-bar-from-assistive-technology | moved, renamed | 15 |
| primitives-drawer--panel-scrolls-inside | primitives-drawer-behaviors--scrolls-only-the-panel | moved, renamed, scrolls and compares boxes | 15, 23 |
| primitives-drawer--not-scrollable | primitives-drawer-behaviors--panel-grows-with-its-content-when-not-scrollable | proved by boxes instead of data-slot | 23 |
| primitives-drawer--first-snap-point | primitives-drawer-behaviors--rests-at-the-first-snap-point | moved, renamed | 15 |
| primitives-drawer--detached-trigger-opens | primitives-drawer-behaviors--detached-trigger-opens-it | moved, also asserts focus return | 15 |
| primitives-drawer--nested-back | primitives-drawer-behaviors--escape-closes-only-the-nested-drawer | moved, renamed | 15 |
| primitives-drawer--menu-item-keeps-open | primitives-drawer-behaviors--menu-item-leaves-it-open | moved, renamed | 15, 27 |
| primitives-drawer--menu-close-closes | primitives-drawer-behaviors--menu-item-in-a-close-closes-it | moved, renamed | 15, 27 |
| primitives-drawer--checkbox-toggles | primitives-drawer-behaviors--menu-checkbox-item-toggles-without-closing | moved, renamed | 15 |
| primitives-drawer--radio-selects | primitives-drawer-behaviors--menu-radio-items-keep-one-choice | moved, renamed | 15 |
| primitives-drawer--menu-nested | primitives-drawer-behaviors--menu-trigger-opens-a-nested-drawer | moved, renamed | 15 |
| primitives-drawer--disabled-item | primitives-drawer-behaviors--disabled-menu-item-is-skipped-by-tab | computed `pointer-events` and scripted click replaced by Tab | 15, 24 |
| (new) | primitives-drawer-behaviors--disabled-menu-checkbox-item-ignores-clicks | disabled checkbox row had no proof | 28 |
| (new) | primitives-drawer-behaviors--disabled-menu-radio-item-ignores-clicks | disabled radio row had no proof | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 51 | 65 |
| Plays | 33 | 39 |
| Tests per theme | 51 | 65 |
| Flip proof | — | 39 of 39 proved |

## Not adjusted

- `HidesTheDragBarFromAssistiveTechnology` finds the bar by `data-slot`: it has no role and no text.
- `ClosesOnOutsidePress` and `OpensOnSwipeFromTheEdge` act on a point: the viewport and the swipe area have no role.
- The corner radius of `default`, `straight` and `inset` has no assertion left: it was read only by computed style (row 24).

## Not covered by the skill

- A look prop of a part inside a list (`DrawerMenuItem variant`, `DrawerMenuCheckboxItem variant`): the menu fixture takes a story-only arg for it, and the story is a Variants one.
