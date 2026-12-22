# kbd

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-kbd--default | primitives-kbd--default | kept | — |
| primitives-kbd--group | primitives-kbd-layouts--key-combination | moved, renamed | 1, 14 |
| primitives-kbd--icon-key | primitives-kbd-layouts--icon-as-key | moved, renamed | 1, 14 |
| primitives-kbd--group-with-icon-key | primitives-kbd-layouts--key-beside-icon-key | moved, renamed | 1, 14 |
| primitives-kbd--shortcut-hint | primitives-kbd-layouts--inside-button | moved, renamed | 1, 14 |
| primitives-kbd--key-element | primitives-kbd-behaviors--is-a-keyboard-element | renamed, back in the sidebar; data-slot assertion dropped | 8, 15, 25 |
| primitives-kbd--group-in-order | primitives-kbd-behaviors--keeps-the-keys-of-a-combination-in-order | renamed; data-slot replaced by text and position | 15, 23, 25 |
| primitives-kbd--fixed-height | primitives-kbd-behaviors--keeps-one-height-and-widens-for-a-long-name | renamed | 8, 15 |
| primitives-kbd--icon-size | primitives-kbd-behaviors--sizes-an-icon-to-the-key | renamed | 8, 15 |
| primitives-kbd--hidden-from-control-name | primitives-kbd-behaviors--stays-out-of-the-name-of-its-button | renamed; found by text, not data-slot | 15, 23 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 10 | 10 |
| Plays | 5 | 5 |
| Tests per theme | 10 | 10 |
| Flip proof | — | 5 of 5 proved |

The "before" counts come from the old files and ids; the old tests were not run.

## Not adjusted

- `KeepsTheKeysOfACombinationInOrder` uses `querySelector('kbd')`: the group has no role.
- `IsAKeyboardElement` asserts the tag name: `kbd` has no role, and the element is the guarantee.
