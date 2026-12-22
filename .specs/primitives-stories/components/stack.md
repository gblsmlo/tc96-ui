# stack

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-stack--playground | primitives-stack--default | `Playground` replaced by `Default` | 2, 3 |
| primitives-stack--playground | primitives-stack-behaviors--stacks-items-downwards | default direction proved by boxes | 21, 24 |
| primitives-stack--directions | primitives-stack-layouts--side-by-side | `direction="row"` | 12 |
| primitives-stack--directions | primitives-stack-behaviors--places-items-side-by-side-in-a-row | split, one guarantee each | 22 |
| primitives-stack--gaps | primitives-stack-behaviors--spreads-items-further-apart-with-each-gap | distance in place of computed `gap`; one Sizes story per value | 21, 24 |
| primitives-stack--aligns | primitives-stack-behaviors--aligns-items-across-the-row | boxes in place of computed `align-items`; one Layouts story per value | 21, 24 |
| primitives-stack--justifies | primitives-stack-behaviors--distributes-items-along-the-row | boxes in place of computed `justify-content`; one Layouts story per value | 21, 24 |
| primitives-stack--states | primitives-stack-layouts--wrapped-onto-lines | `wrap` is a layout | 12 |
| primitives-stack--states | primitives-stack-behaviors--wraps-items-that-do-not-fit | split; `group.children` read replaced by text | 22, 23 |
| primitives-stack--states | primitives-stack-behaviors--keeps-items-on-one-line | split | 22 |
| primitives-stack--as-list | primitives-stack-behaviors--renders-as-the-element-you-pass | moved; `tagName` and computed `display` removed | 15, 24 |
| (new) | primitives-stack-layouts--aligned-to-start | written | 28 |
| (new) | primitives-stack-layouts--aligned-to-center | written | 28 |
| (new) | primitives-stack-layouts--aligned-to-end | written | 28 |
| (new) | primitives-stack-layouts--aligned-on-baseline | written | 28 |
| (new) | primitives-stack-layouts--packed-in-center | written | 28 |
| (new) | primitives-stack-layouts--packed-at-end | written | 28 |
| (new) | primitives-stack-layouts--spread-to-edges | written | 28 |
| (new) | primitives-stack-sizes--gap-0 | written | 28 |
| (new) | primitives-stack-sizes--gap-1 | written | 28 |
| (new) | primitives-stack-sizes--gap-3 | written | 28 |
| (new) | primitives-stack-sizes--gap-4 | written | 28 |
| (new) | primitives-stack-sizes--gap-6 | written | 28 |
| (new) | primitives-stack-sizes--gap-8 | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 7 | 24 |
| Plays | 7 | 8 |
| Tests per theme | 7 | 24 |
| Flip proof | — | 8 of 8 proved |

## Not covered by the skill

- `gap`: as in `grid` (Sizes, `Gap4`).
- `align="stretch"` and `justify="start"` look like the unset default: no story; the comparison behaviours cover them.
