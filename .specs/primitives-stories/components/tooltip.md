# Tooltip

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-tooltip--default | primitives-tooltip--default | kept, play moved out | 21 |
| primitives-tooltip--default | primitives-tooltip-behaviors--opens-on-hover | split from the Default play | 21, 22 |
| primitives-tooltip--default | primitives-tooltip-behaviors--sits-centered-above-the-trigger | split; boxes instead of `data-side` and `data-align` | 22, 25 |
| primitives-tooltip--bottom | primitives-tooltip-layouts--popup-on-bottom | moved, renamed by placement | 1, 12, 14 |
| primitives-tooltip--bottom | primitives-tooltip-behaviors--sits-centered-below-the-trigger-on-the-bottom-side | play moved; boxes instead of `data-side` | 21, 25 |
| primitives-tooltip--icon-only | primitives-tooltip-layouts--without-label | moved, renamed | 1, 14, 21 |
| primitives-tooltip--icon-only | primitives-tooltip-behaviors--adds-no-description-to-the-trigger | play moved | 15, 21 |
| primitives-tooltip--with-shortcut | primitives-tooltip-layouts--with-shortcut | moved | 1 |
| primitives-tooltip--grouped | primitives-tooltip-layouts--grouped | moved, play moved out | 1, 21 |
| primitives-tooltip--grouped | primitives-tooltip-behaviors--opens-the-next-one-at-once-in-a-group | play moved | 15, 21 |
| primitives-tooltip--shared-popup | primitives-tooltip-layouts--shared-popup | moved, play moved out | 1, 21 |
| primitives-tooltip--shared-popup | primitives-tooltip-behaviors--shows-the-hint-of-the-hovered-trigger | play moved | 15, 21 |
| primitives-tooltip--disabled | primitives-tooltip-states--disabled | moved, play moved out | 1, 21 |
| primitives-tooltip--disabled | primitives-tooltip-behaviors--disabled-never-opens | play moved; retrying waits replace the sleeps; `data-trigger-disabled` assertion removed | 15, 25 |
| primitives-tooltip--waits-for-delay | primitives-tooltip-behaviors--waits-for-its-delay-before-opening | times the opening instead of sleeping | 15 |
| primitives-tooltip--closes-when-pointer-leaves | primitives-tooltip-behaviors--closes-when-pointer-leaves | moved, back in the sidebar | 1, 8 |
| primitives-tooltip--stays-open-over-popup | primitives-tooltip-behaviors--stays-open-while-the-pointer-is-over-it | moved, renamed; a retrying wait that must time out replaces the sleep | 15 |
| primitives-tooltip--opens-on-focus-without-delay | primitives-tooltip-behaviors--opens-on-keyboard-focus-without-delay | moved, renamed | 1, 8, 15 |
| primitives-tooltip--closes-when-focus-leaves | primitives-tooltip-behaviors--closes-when-focus-leaves | moved, back in the sidebar | 1, 8 |
| primitives-tooltip--closes-on-escape | primitives-tooltip-behaviors--closes-on-escape | moved, back in the sidebar | 1, 8 |
| primitives-tooltip--closes-on-outside-press | primitives-tooltip-behaviors--closes-on-outside-press | moved, back in the sidebar | 1, 8 |
| primitives-tooltip--closes-on-trigger-press | primitives-tooltip-behaviors--closes-on-trigger-press-and-stays-closed | moved, renamed | 15 |
| primitives-tooltip--press-reaches-trigger-on-click | primitives-tooltip-behaviors--lets-the-press-reach-the-trigger | moved, renamed, story-only arg | 15, 27 |
| (new) | primitives-tooltip-layouts--popup-on-right | `side` value | 28 |
| (new) | primitives-tooltip-layouts--popup-on-left | `side` value | 28 |
| (new) | primitives-tooltip-layouts--aligned-to-start | `align` value | 28 |
| (new) | primitives-tooltip-layouts--aligned-to-end | `align` value | 28 |
| (new) | primitives-tooltip-layouts--anchored-to-another-element | `anchor` had no story | 28 |
| (new) | primitives-tooltip-behaviors--lines-up-with-its-anchor | `anchor` had no proof | 28 |
| (new) | primitives-tooltip-states--open | condition set by `defaultOpen` | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 16 | 30 |
| Plays | 15 | 17 |
| Tests per theme | 16 | 30 |
| Flip proof | — | 17 of 17 proved |

## Not adjusted

- The popup is found by `data-slot` from its text: it has no role.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| accessibility | packages/primitives/src/components/tooltip.tsx:18 | The hint is not linked to the trigger (documented): a screen reader never gets it. Consider `aria-describedby` for a hint that adds more than the trigger's name. |

## Not covered by the skill

- Proving that something stays open, never opens or waits, over a time window without a sleep: the play waits for the change and expects that wait to time out, and times the opening with `performance.now()`.
- `side="inline-start"` and `"inline-end"` look like `left` and `right` in a left-to-right page: no story of their own.
