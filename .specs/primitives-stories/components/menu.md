# Menu

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-menu-menu-item--default | primitives-menu-behaviors--aligns-the-labels-of-every-kind-of-item | part of Menu; play merged | 5, 21 |
| primitives-menu-menu-item--every-kind | primitives-menu-layouts--every-kind-of-item | part of Menu | 5, 12 |
| primitives-menu-menu-item--every-kind | primitives-menu-behaviors--aligns-the-labels-of-every-kind-of-item | play moved | 21 |
| primitives-menu--default | primitives-menu--default | kept, play moved to Behaviors | 21 |
| primitives-menu--default | primitives-menu-behaviors--opens-on-click | play moved | 21 |
| primitives-menu--open-on-hover | primitives-menu-behaviors--opens-on-hover | moved, renamed | 1, 15 |
| primitives-menu--icon-trigger | primitives-menu-layouts--icon-trigger | moved, description as JSDoc | 1, 20 |
| primitives-menu--inline-end-side | primitives-menu-layouts--popup-on-inline-end | moved, renamed; data-side assert dropped | 1, 14, 21, 25 |
| primitives-menu--inline-end-side | primitives-menu-behaviors--opens-beside-the-trigger-on-the-inline-end | play moved | 21 |
| primitives-menu--destructive-item | primitives-menu-variants--item-destructive | moved, part then value | 1, 14 |
| primitives-menu--destructive-item | primitives-menu-behaviors--runs-a-destructive-action | play moved; data-variant assert dropped | 21, 25 |
| primitives-menu--disabled-item | primitives-menu-states--disabled-item | moved | 1 |
| primitives-menu--disabled-item | primitives-menu-behaviors--disabled-item-ignores-clicks | play moved, fired click | 21 |
| primitives-menu--with-group-label | primitives-menu-layouts--label-over-items | moved, renamed | 1, 14 |
| primitives-menu--with-group-label | primitives-menu-behaviors--names-each-group-by-its-label | play moved | 21 |
| primitives-menu--with-shortcuts | primitives-menu-layouts--shortcuts-after-labels | moved, renamed | 1, 14 |
| primitives-menu--with-shortcuts | primitives-menu-behaviors--leaves-the-shortcut-out-of-the-item-name | play moved, asserts the name | 21 |
| primitives-menu--inset-item | primitives-menu-layouts--inset-item | moved | 1 |
| primitives-menu--inset-item | primitives-menu-behaviors--aligns-the-labels-of-every-kind-of-item | play merged; data-inset assert dropped | 21, 25 |
| primitives-menu--keep-open-on-click | primitives-menu-behaviors--stays-open-when-items-do-not-close-it | moved, renamed | 1, 15 |
| primitives-menu--with-checkbox-items | primitives-menu-layouts--checkbox-items-after-actions | moved, renamed (radio items left to their own story) | 1, 13, 14 |
| primitives-menu--with-checkbox-items | primitives-menu-behaviors--puts-the-check-after-the-label | play split | 21, 22 |
| primitives-menu--with-checkbox-items | primitives-menu-behaviors--toggles-a-checkbox-item-and-stays-open | play split | 21, 22 |
| primitives-menu--with-switch-items | primitives-menu-variants--checkbox-item-switch | moved, part then value | 1, 14 |
| primitives-menu--with-switch-items | primitives-menu-behaviors--toggles-a-switch-item-off | play moved | 21 |
| primitives-menu--with-radio-group | primitives-menu-layouts--radio-items-after-actions | moved, renamed | 1, 14 |
| primitives-menu--with-radio-group | primitives-menu-behaviors--checks-only-the-radio-item-picked | play moved | 21 |
| primitives-menu--with-link-item | primitives-menu-layouts--link-item-after-actions | moved, renamed | 1, 14 |
| primitives-menu--with-link-item | primitives-menu-behaviors--renders-a-link-item-as-a-link | play moved; tagName assert dropped | 21 |
| primitives-menu--with-submenu | primitives-menu-layouts--submenu-among-actions | moved, renamed | 1, 14 |
| primitives-menu--with-submenu | primitives-menu-behaviors--opens-a-submenu-with-arrow-right | play moved; attribute asserts replaced by aria-expanded | 21, 25 |
| primitives-menu--labelled-groups | primitives-menu-layouts--labelled-groups | moved, open, JSDoc | 1, 20 |
| primitives-menu--header-over-groups | primitives-menu-layouts--header-over-groups | moved, open, JSDoc | 1, 20 |
| primitives-menu--two-line-items | primitives-menu-layouts--two-line-items | moved, open, JSDoc | 1, 20 |
| primitives-menu--two-line-radio-items | primitives-menu-layouts--two-line-radio-items | moved, open, JSDoc | 1, 20 |
| primitives-menu--radio-group-in-submenu | primitives-menu-layouts--radio-group-in-submenu | moved, open, JSDoc | 1, 20 |
| primitives-menu--radio-group-in-submenu | primitives-menu-behaviors--reports-the-value-picked-in-a-submenu | play moved | 21, 27 |
| primitives-menu--opens-a-dialog | primitives-menu-behaviors--opens-a-dialog-from-an-item | moved, renamed | 1, 15 |
| primitives-menu--focus-outline-on-keyboard | primitives-menu-behaviors--shows-focus-outline-from-keyboard | moved, renamed, back in the sidebar | 1, 8, 15 |
| primitives-menu--closes-on-select | primitives-menu-behaviors--closes-and-returns-focus-after-a-selection | moved, renamed | 1, 8, 15 |
| primitives-menu--submenu-item-closes-all | primitives-menu-behaviors--closes-every-menu-after-a-submenu-selection | moved, renamed | 1, 8, 15 |
| (new) | primitives-menu-layouts--popup-on-top | new | 28 |
| (new) | primitives-menu-layouts--popup-on-left | new | 28 |
| (new) | primitives-menu-layouts--popup-on-right | new | 28 |
| (new) | primitives-menu-layouts--popup-on-inline-start | new | 28 |
| (new) | primitives-menu-layouts--popup-aligned-to-start | new | 28 |
| (new) | primitives-menu-layouts--popup-aligned-to-end | new | 28 |
| (new) | primitives-menu-layouts--inset-group-label | new | 28 |
| (new) | primitives-menu-variants--link-item-destructive | new | 28 |
| (new) | primitives-menu-states--open | new | 28 |
| (new) | primitives-menu-states--disabled | new | 28 |
| (new) | primitives-menu-behaviors--closes-on-escape | new | 28 |
| (new) | primitives-menu-behaviors--arrow-keys-move-between-items | new | 28 |
| (new) | primitives-menu-behaviors--jumps-to-the-item-that-starts-with-the-typed-letter | new | 28 |
| (new) | primitives-menu-behaviors--runs-the-focused-item-on-enter | new | 28 |
| (new) | primitives-menu-behaviors--disabled-item-ignores-enter | new | 28 |
| (new) | primitives-menu-layouts--inset-link-item | new | 28 |
| (new) | primitives-menu-layouts--inset-sub-trigger | new | 28 |
| (new) | primitives-menu-states--disabled-checkbox-item | new | 28 |
| (new) | primitives-menu-states--disabled-radio-item | new | 28 |
| (new) | primitives-menu-states--disabled-submenu | new | 28 |
| (new) | primitives-menu-behaviors--disabled-checkbox-item-ignores-enter | new | 28 |
| (new) | primitives-menu-behaviors--disabled-submenu-ignores-arrow-right | new | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 26 | 61 |
| Plays | 21 | 27 |
| Tests per theme | 26 | 61 |
| Flip proof | — | 27 of 27 proved |

## Not adjusted

- `ShowsFocusOutlineFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).
- `AlignsTheLabelsOfEveryKindOfItem` and `PutsTheCheckAfterTheLabel` find the icon, label and indicator by element: they have no role.
- The `MenuItem` playground controls (`label`, `icon`, `shortcut`, `disabled`, `variant`) are gone with the second root.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API (docs) | packages/primitives/src/components/menu/ACCESSIBILITY.md:39 | The text names the play `FocusOutlineOnKeyboard` in `menu.stories.tsx`; it is now `ShowsFocusOutlineFromKeyboard` in `behaviors.stories.tsx`. |

## Not covered by the skill

- `MenuItem` had its own root title in the folder: its stories became `Menu` stories (`EveryKindOfItem`, `AlignsTheLabelsOfEveryKindOfItem`).
