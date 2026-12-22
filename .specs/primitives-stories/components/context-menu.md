# ContextMenu

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-contextmenu--default | primitives-contextmenu--default | kept, play moved to Behaviors | 21 |
| primitives-contextmenu--default | primitives-contextmenu-behaviors--opens-on-right-click-in-place-of-the-browser-menu | play split; data-side and data-align asserts dropped | 21, 22, 25 |
| primitives-contextmenu--default | primitives-contextmenu-behaviors--opens-below-the-pointer | play split | 21, 22 |
| primitives-contextmenu--disabled | primitives-contextmenu-states--disabled | moved | 1 |
| primitives-contextmenu--disabled | primitives-contextmenu-behaviors--leaves-the-browser-menu-when-disabled | play moved | 21 |
| primitives-contextmenu--with-group-label | primitives-contextmenu-layouts--label-over-items | moved, renamed | 1, 14 |
| primitives-contextmenu--with-group-label | primitives-contextmenu-behaviors--names-each-group-by-its-label | play moved | 21 |
| primitives-contextmenu--with-shortcuts | primitives-contextmenu-layouts--shortcuts-after-labels | moved, renamed | 1, 14 |
| primitives-contextmenu--with-shortcuts | primitives-contextmenu-behaviors--leaves-the-shortcut-out-of-the-item-name | play moved, asserts the name | 21 |
| primitives-contextmenu--without-icons | primitives-contextmenu-layouts--without-icons | moved | 1 |
| primitives-contextmenu--without-icons | primitives-contextmenu-behaviors--keeps-a-minimum-width-with-short-labels | play moved | 21 |
| primitives-contextmenu--inset-item | primitives-contextmenu-layouts--inset-item | moved | 1 |
| primitives-contextmenu--inset-item | primitives-contextmenu-behaviors--aligns-an-inset-label-with-labels-after-icons | play moved; data-inset assert dropped | 21, 25 |
| primitives-contextmenu--keep-open-on-click | primitives-contextmenu-behaviors--stays-open-when-items-do-not-close-it | moved, renamed | 1, 15 |
| primitives-contextmenu--with-checkbox-items | primitives-contextmenu-layouts--checkbox-items-after-actions | moved, renamed (radio items left to their own story) | 1, 13, 14 |
| primitives-contextmenu--with-checkbox-items | primitives-contextmenu-behaviors--puts-the-check-after-the-label | play split | 21, 22 |
| primitives-contextmenu--with-checkbox-items | primitives-contextmenu-behaviors--toggles-a-checkbox-item-and-stays-open | play split | 21, 22 |
| primitives-contextmenu--with-switch-items | primitives-contextmenu-variants--checkbox-item-switch | moved, part then value | 1, 14 |
| primitives-contextmenu--with-switch-items | primitives-contextmenu-behaviors--toggles-a-switch-item-off | play moved | 21 |
| primitives-contextmenu--with-radio-group | primitives-contextmenu-layouts--radio-items-after-actions | moved, renamed | 1, 14 |
| primitives-contextmenu--with-radio-group | primitives-contextmenu-behaviors--checks-only-the-radio-item-picked | play moved | 21 |
| primitives-contextmenu--with-link-item | primitives-contextmenu-layouts--link-item-after-actions | moved, renamed | 1, 14 |
| primitives-contextmenu--with-link-item | primitives-contextmenu-behaviors--renders-a-link-item-as-a-link | play moved; tagName assert replaced by href | 21 |
| primitives-contextmenu--disabled-item | primitives-contextmenu-states--disabled-item | moved | 1 |
| primitives-contextmenu--disabled-item | primitives-contextmenu-behaviors--disabled-item-ignores-clicks | play moved, fired click | 21 |
| primitives-contextmenu--destructive-item | primitives-contextmenu-variants--item-destructive | moved, part then value | 1, 14 |
| primitives-contextmenu--destructive-item | primitives-contextmenu-behaviors--runs-a-destructive-action | play moved; data-variant assert dropped | 21, 25 |
| primitives-contextmenu--with-submenu | primitives-contextmenu-layouts--submenu-among-actions | moved, renamed | 1, 14 |
| primitives-contextmenu--with-submenu | primitives-contextmenu-behaviors--opens-a-submenu-with-arrow-right | play moved; attribute asserts replaced by aria-expanded | 21, 25 |
| primitives-contextmenu--submenu-item-closes-all | primitives-contextmenu-behaviors--closes-every-menu-after-a-submenu-selection | moved, renamed | 1, 8, 15 |
| primitives-contextmenu--opens-on-long-press | primitives-contextmenu-behaviors--opens-on-long-press | moved, back in the sidebar | 1, 8 |
| primitives-contextmenu--focus-outline-on-keyboard | primitives-contextmenu-behaviors--shows-focus-outline-from-keyboard | moved, renamed | 1, 8, 15 |
| primitives-contextmenu--closes-on-escape | primitives-contextmenu-behaviors--closes-on-escape | moved | 1, 8 |
| primitives-contextmenu--closes-on-select | primitives-contextmenu-behaviors--closes-after-a-selection | moved, renamed | 1, 8, 15 |
| (new) | primitives-contextmenu-layouts--popup-on-top | new | 28 |
| (new) | primitives-contextmenu-layouts--popup-on-left | new | 28 |
| (new) | primitives-contextmenu-layouts--popup-on-right | new | 28 |
| (new) | primitives-contextmenu-layouts--popup-on-inline-start | new | 28 |
| (new) | primitives-contextmenu-layouts--popup-on-inline-end | new | 28 |
| (new) | primitives-contextmenu-layouts--popup-aligned-to-start | new | 28 |
| (new) | primitives-contextmenu-layouts--popup-aligned-to-end | new | 28 |
| (new) | primitives-contextmenu-layouts--inset-group-label | new | 28 |
| (new) | primitives-contextmenu-variants--link-item-destructive | new | 28 |
| (new) | primitives-contextmenu-states--open | new | 28 |
| (new) | primitives-contextmenu-behaviors--arrow-keys-move-between-items | new | 28 |
| (new) | primitives-contextmenu-behaviors--jumps-to-the-item-that-starts-with-the-typed-letter | new | 28 |
| (new) | primitives-contextmenu-behaviors--runs-the-focused-item-on-enter | new | 28 |
| (new) | primitives-contextmenu-behaviors--disabled-item-ignores-enter | new | 28 |
| (new) | primitives-contextmenu-layouts--inset-link-item | new | 28 |
| (new) | primitives-contextmenu-layouts--inset-sub-trigger | new | 28 |
| (new) | primitives-contextmenu-states--disabled-checkbox-item | new | 28 |
| (new) | primitives-contextmenu-states--disabled-radio-item | new | 28 |
| (new) | primitives-contextmenu-states--disabled-submenu | new | 28 |
| (new) | primitives-contextmenu-behaviors--disabled-checkbox-item-ignores-enter | new | 28 |
| (new) | primitives-contextmenu-behaviors--disabled-submenu-ignores-arrow-right | new | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 19 | 55 |
| Plays | 19 | 27 |
| Tests per theme | 19 | 55 |
| Flip proof | — | 27 of 27 proved |

## Not adjusted

- `ShowsFocusOutlineFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).
- `PutsTheCheckAfterTheLabel` finds the label and indicator by element: they have no role.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/context-menu.tsx:222 | The `switch` variant wraps the children in a plain `span`, while the default variant and `Menu` lay the icon and label out with `flex gap-2`; an icon there is not spaced. |

## Not covered by the skill

- A context menu has no `defaultOpen` that places it, so the open stories right-click their area on mount (`openOnMount`).
