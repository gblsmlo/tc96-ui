# text

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-text--default | primitives-text--default | kept; play removed (class checks) | 21, 24 |
| primitives-text--muted | primitives-text-variants--muted | moved; class checks removed | 1, 24 |
| primitives-text--foregrounds | primitives-text-variants--destructive | one story per value | 28 |
| primitives-text--foregrounds | primitives-text-variants--inherit | one story per value | 28 |
| primitives-text--sizes | primitives-text-sizes--all | side-by-side kept as `All`; one story per value | 11, 28 |
| primitives-text--sizes | primitives-text-behaviors--grows-with-each-size | widths in place of classes | 21, 24 |
| primitives-text--weights | primitives-text-variants--bold | one story per value (8 in all); class checks removed | 24, 28 |
| primitives-text--families | primitives-text-variants--heading | one story per value | 24, 28 |
| primitives-text--families | primitives-text-variants--mono | one story per value | 24, 28 |
| primitives-text--headings | primitives-text-layouts--heading-levels | moved, renamed; class checks removed | 12, 24 |
| primitives-text--as-paragraph | primitives-text-behaviors--renders-as-the-element-you-pass | proved with a heading role in place of `tagName`; only set `render` | 3, 23 |
| primitives-text--truncated | primitives-text-layouts--truncated-line | moved, renamed | 12, 14 |
| primitives-text--truncated | primitives-text-behaviors--cuts-a-long-line-short | play; class check removed | 21, 24 |
| primitives-text--class-name-wins | primitives-text-behaviors--lets-a-class-override-its-size | heights in place of classes | 8, 15, 24 |
| (new) | primitives-text-layouts--text-at-start | written | 28 |
| (new) | primitives-text-layouts--centered-text | written | 28 |
| (new) | primitives-text-layouts--text-at-end | written | 28 |
| (new) | primitives-text-layouts--text-at-left | written | 28 |
| (new) | primitives-text-layouts--text-at-right | written | 28 |
| (new) | primitives-text-layouts--justified-text | written | 28 |
| (new) | primitives-text-sizes--extra-small | written | 28 |
| (new) | primitives-text-sizes--small | written | 28 |
| (new) | primitives-text-sizes--large | written | 28 |
| (new) | primitives-text-sizes--extra-large | written | 28 |
| (new) | primitives-text-sizes--double-extra-large | written | 28 |
| (new) | primitives-text-sizes--triple-extra-large | written | 28 |
| (new) | primitives-text-sizes--quadruple-extra-large | written | 28 |
| (new) | primitives-text-sizes--quintuple-extra-large | written | 28 |
| (new) | primitives-text-sizes--sextuple-extra-large | written | 28 |
| (new) | primitives-text-sizes--septuple-extra-large | written | 28 |
| (new) | primitives-text-sizes--octuple-extra-large | written | 28 |
| (new) | primitives-text-variants--thin | written | 28 |
| (new) | primitives-text-variants--extra-light | written | 28 |
| (new) | primitives-text-variants--light | written | 28 |
| (new) | primitives-text-variants--medium | written | 28 |
| (new) | primitives-text-variants--semibold | written | 28 |
| (new) | primitives-text-variants--extra-bold | written | 28 |
| (new) | primitives-text-variants--black | written | 28 |
| (new) | primitives-text-variants--tracking-normal | written | 28 |
| (new) | primitives-text-variants--tracking-tight | written | 28 |
| (new) | primitives-text-variants--tracking-tighter | written | 28 |
| (new) | primitives-text-variants--tracking-wide | written | 28 |
| (new) | primitives-text-variants--tracking-wider | written | 28 |
| (new) | primitives-text-variants--tracking-widest | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 10 | 44 |
| Plays | 10 | 4 |
| Tests per theme | 10 | 43 |
| Flip proof | — | 4 of 4 proved |

## Not adjusted

- No `leading` stories: the prop has no effect (see Component suggestions), so each would look like `Default`.
- Weight, family and foreground looks are no longer asserted.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| bug | packages/primitives/src/components/text/text.tsx:9 | `leading` is always dropped: `cva` emits it before the `size` class, and `tailwind-merge` removes a line height that precedes a font size. `size` defaults to `base`, so it never applies. `bun -e` of `cn(textVariants({leading:'loose'}))` prints `font-sans text-foreground text-base font-normal`. Emit `leading` after `size`. |

## Not covered by the skill

- Names for `3xl` to `8xl`: `TripleExtraLarge` to `OctupleExtraLarge`.
- A prop the component ships that does nothing (`leading`): no story, component bug.
- `align` is a placement prop: its values are Layouts.
