# Popover

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-popover--default | primitives-popover--default | kept, play moved out | 21 |
| primitives-popover--default | primitives-popover-behaviors--opens-on-click | split from the Default play | 21, 22 |
| primitives-popover--default | primitives-popover-behaviors--takes-its-name-from-the-title | split | 22 |
| primitives-popover--default | primitives-popover-behaviors--takes-its-description-from-the-description | split | 22 |
| primitives-popover--with-close-button | primitives-popover-layouts--with-close-button | moved, play moved out | 1, 21 |
| primitives-popover--with-close-button | primitives-popover-behaviors--opens-from-the-keyboard-with-focus-inside | split | 22 |
| primitives-popover--with-close-button | primitives-popover-behaviors--closes-from-close-button | split | 22 |
| primitives-popover--with-close-button | primitives-popover-behaviors--returns-focus-to-trigger-on-close-button | split | 22 |
| primitives-popover--without-description | primitives-popover-layouts--without-description | moved | 1 |
| primitives-popover--without-title | primitives-popover-layouts--without-title | moved | 1 |
| primitives-popover--modal | primitives-popover-behaviors--keeps-focus-inside-when-modal | moved, renamed | 15, 21 |
| primitives-popover--opens-on-hover | primitives-popover-behaviors--opens-on-hover | moved, split | 22 |
| primitives-popover--opens-on-hover | primitives-popover-behaviors--closes-when-the-pointer-leaves | split | 22 |
| primitives-popover--opens-on-hover | primitives-popover-layouts--hint-beside-a-field | the arrangement the play rendered | 12 |
| primitives-popover--placement | primitives-popover-behaviors--sits-above-the-trigger-from-its-start | boxes instead of `data-side` and `data-align` | 15, 25 |
| primitives-popover--placement | primitives-popover-layouts--popup-on-top | split by placement value | 13, 14 |
| primitives-popover--placement | primitives-popover-layouts--aligned-to-start | split by placement value | 13, 14 |
| primitives-popover--detached-triggers | primitives-popover-layouts--detached-triggers | moved, play moved out | 1, 21 |
| primitives-popover--detached-triggers | primitives-popover-behaviors--moves-one-popup-between-triggers | play moved | 15 |
| primitives-popover--with-anchor | primitives-popover-layouts--anchored-to-another-element | moved, renamed | 1, 14 |
| primitives-popover--with-anchor | primitives-popover-behaviors--lines-up-with-its-anchor | play moved; anchor found by text instead of a test id | 21, 23 |
| primitives-popover--trigger-closes | primitives-popover-behaviors--closes-on-trigger-press | moved, renamed, back in the sidebar | 1, 8, 15 |
| primitives-popover--escape-restores-focus | primitives-popover-behaviors--closes-on-escape | split | 22 |
| primitives-popover--escape-restores-focus | primitives-popover-behaviors--returns-focus-to-trigger-on-escape | split | 15, 22 |
| primitives-popover--closes-on-outside-press | primitives-popover-behaviors--closes-on-outside-press | moved, back in the sidebar | 1, 8 |
| primitives-popover--closes-on-focus-out | primitives-popover-behaviors--closes-when-focus-leaves | moved, renamed | 1, 8, 15 |
| (new) | primitives-popover-layouts--popup-on-right | `side` value | 28 |
| (new) | primitives-popover-layouts--popup-on-left | `side` value | 28 |
| (new) | primitives-popover-layouts--aligned-to-end | `align` value | 28 |
| (new) | primitives-popover-variants--compact | `tooltipStyle` had no story of its own | 28 |
| (new) | primitives-popover-states--open | condition set by `defaultOpen` | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 13 | 31 |
| Plays | 11 | 17 |
| Tests per theme | 13 | 31 |
| Flip proof | — | 17 of 17 proved |

## Not covered by the skill

- `side="inline-start"` and `"inline-end"` look like `left` and `right` in a left-to-right page: no story of their own.
