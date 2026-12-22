# Toast

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-toast--default | primitives-toast--default | kept; the `position` arg equal to the default removed | 17 |
| primitives-toast--success | primitives-toast-variants--success | moved; rendered open | 1, 12 |
| primitives-toast--error-type | primitives-toast-variants--error-type | moved; rendered open; the `Error` name override dropped | 1, 12 |
| primitives-toast--info | primitives-toast-variants--info | moved; rendered open | 1, 12 |
| primitives-toast--warning | primitives-toast-variants--warning | moved; rendered open | 1, 12 |
| primitives-toast--loading | primitives-toast-states--loading | moved; rendered open | 1, 12 |
| primitives-toast--top-left | primitives-toast-layouts--stack-at-top-left | moved, renamed | 1, 14 |
| primitives-toast--top-center | primitives-toast-layouts--stack-at-top-center | moved, renamed | 1, 14 |
| primitives-toast--top-right | primitives-toast-layouts--stack-at-top-right | moved, renamed | 1, 14 |
| primitives-toast--bottom-left | primitives-toast-layouts--stack-at-bottom-left | moved, renamed | 1, 14 |
| primitives-toast--bottom-center | primitives-toast-layouts--stack-at-bottom-center | moved, renamed | 1, 14 |
| primitives-toast--title-only | primitives-toast-layouts--without-description | moved, renamed; rendered open | 1, 14 |
| primitives-toast--with-action | primitives-toast-layouts--action-beside-text | moved, renamed; rendered open | 1, 14 |
| primitives-toast--stacked | primitives-toast-layouts--stacked-messages | moved, renamed; rendered open | 1, 14 |
| primitives-toast--anchored | primitives-toast-layouts--beside-an-anchor | moved, renamed; rendered open | 1, 14 |
| primitives-toast--tooltip-style | primitives-toast-layouts--title-only-beside-an-anchor | moved, renamed; rendered open | 1, 14 |
| primitives-toast--shows-on-add | primitives-toast-behaviors--shows-a-toast-when-added | moved, renamed, back in the sidebar | 1, 8, 15 |
| primitives-toast--announced-quietly | primitives-toast-behaviors--announces-toasts-politely | split | 22 |
| primitives-toast--announced-quietly | primitives-toast-behaviors--leaves-focus-on-the-trigger | split | 22 |
| primitives-toast--type-icon-hidden | primitives-toast-behaviors--hides-the-type-icon-from-screen-readers | icon found as the svg, not by `data-slot` | 8, 15, 23 |
| primitives-toast--action-closes | primitives-toast-behaviors--closes-the-toast-from-its-action | module `fn()` is now the `onUndo` arg | 15, 27 |
| primitives-toast--same-id-updates | primitives-toast-behaviors--keeps-one-toast-per-id | split | 22 |
| primitives-toast--same-id-updates | primitives-toast-behaviors--replays-an-animation-when-added-again | class assertion replaced by the running CSS animation | 22, 24 |
| primitives-toast--closes-after-timeout | primitives-toast-behaviors--closes-after-its-timeout | moved | 8, 15 |
| primitives-toast--promise-settles | primitives-toast-behaviors--updates-one-toast-when-the-promise-resolves | `data-type` assertions removed; name, description and count prove it | 15, 25 |
| primitives-toast--anchored-to-element | primitives-toast-behaviors--sits-beside-its-anchor | split | 22 |
| primitives-toast--anchored-to-element | primitives-toast-behaviors--leaves-escape-to-the-anchor-tooltip | split; the tooltip is now opened before Escape | 22 |
| primitives-toast--tooltip-title-only | primitives-toast-behaviors--shows-only-the-title-in-the-compact-style | a `type` set so that the missing-icon check can fail | 15, 23 |
| primitives-toast--placed-by-position | primitives-toast-behaviors--places-the-stack-by-position | moved, renamed | 8, 15 |
| (new) | primitives-toast-behaviors--closes-on-escape | missing guarantee | 28 |
| (new) | primitives-toast-behaviors--expands-the-stack-on-focus | missing guarantee | 28 |
| (new) | primitives-toast-behaviors--shows-nothing-without-an-anchor | missing guarantee | 28 |

`toast-layouts.tsx` was merged into `toast-fixtures.tsx` (row 6); no other folder imported it. `toastTypeNames` was dropped and `composedToastId` and `ToastScene` are no longer exported. `AnchorlessToast` is new.

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 26 | 32 |
| Plays | 10 | 16 |
| Tests per theme | 26 (from `ids.txt`; not rerun) | 32 passed |
| Flip proof | not run | 16 of 16 proved |

## Not adjusted

- `querySelector('svg')` stays in `HidesTheTypeIconFromScreenReaders` and `ShowsOnlyTheTitleInTheCompactStyle`: the icon has no role.
- `ReplaysAnAnimationWhenAddedAgain` reads the running CSS animations of the toast; it depends on the test browser not asking for reduced motion.
- Swipe to dismiss and a rejected promise have no play (the fixtures' promise never rejects; swipe was not attempted).

## Not covered by the skill

- `toast.type` is not a prop of the component but changes the look: `Success`, `ErrorType`, `Info`, `Warning` are Variants through the story's `render`; `Loading` is a State.
- Layouts, Variants and States stories render the toast on mount, as the open state of something that opens; `Default` stays closed behind its button.
