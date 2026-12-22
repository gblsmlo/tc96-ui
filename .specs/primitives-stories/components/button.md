# button

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-button-behaviors--calls-on-click-on-click | primitives-button-behaviors--calls-on-click-on-click | kept | — |
| primitives-button-behaviors--calls-on-click-on-enter | primitives-button-behaviors--calls-on-click-on-enter | kept | — |
| primitives-button-behaviors--calls-on-click-on-space | primitives-button-behaviors--calls-on-click-on-space | kept | — |
| primitives-button-behaviors--disabled-is-skipped-by-tab | primitives-button-behaviors--disabled-is-skipped-by-tab | kept | — |
| primitives-button-behaviors--loading-is-skipped-by-tab | primitives-button-behaviors--loading-is-skipped-by-tab | kept | — |
| primitives-button-behaviors--renders-a-link-when-given-one | primitives-button-behaviors--renders-a-link-when-given-one | last assertion is now the missing button role | weak |
| primitives-button-behaviors--keeps-focus-indicator-in-forced-colors | primitives-button-behaviors--keeps-focus-indicator-in-forced-colors | kept | — |
| primitives-button--default | primitives-button--default | kept | — |
| primitives-button-layouts--icon-before-label | primitives-button-layouts--icon-before-label | kept | — |
| primitives-button-layouts--icon-after-label | primitives-button-layouts--icon-after-label | kept | — |
| primitives-button-sizes--all | primitives-button-sizes--all | kept | — |
| primitives-button-sizes--sm | primitives-button-sizes--small | full size name | 14 |
| primitives-button-sizes--lg | primitives-button-sizes--large | full size name | 14 |
| primitives-button-sizes--xl | primitives-button-sizes--extra-large | full size name | 14 |
| primitives-button-sizes--icon-sm | primitives-button-sizes--icon-small | full size name | 14 |
| primitives-button-sizes--icon | primitives-button-sizes--icon | kept | — |
| primitives-button-sizes--icon-lg | primitives-button-sizes--icon-large | full size name | 14 |
| primitives-button-sizes--icon-xl | primitives-button-sizes--icon-extra-large | full size name | 14 |
| primitives-button-states--disabled | primitives-button-states--disabled | kept | — |
| primitives-button-states--loading | primitives-button-states--loading | kept | — |
| primitives-button-variants--all | primitives-button-variants--all | kept | — |
| primitives-button-variants--secondary | primitives-button-variants--secondary | kept | — |
| primitives-button-variants--outline | primitives-button-variants--outline | kept | — |
| primitives-button-variants--destructive | primitives-button-variants--destructive | kept | — |
| primitives-button-variants--destructive-outline | primitives-button-variants--destructive-outline | kept | — |
| primitives-button-variants--ghost | primitives-button-variants--ghost | kept | — |
| primitives-button-variants--link | primitives-button-variants--link | play removed; the guarantee is in Behaviors, as a width comparison in place of computed padding | 21, 24 |
| (new) | primitives-button-behaviors--link-variant-takes-no-side-padding | takes the guarantee of the old `Link` play | — |

Every file: packages imported before the preview, meta keys in the order of the brief.

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 27 | 28 |
| Plays | 8 | 8 |
| Tests per theme | 25 | 26 |
| Flip proof | not run | 8 of 8 proved |

## Not adjusted

- `KeepsFocusIndicatorInForcedColors` reads the style sheets: a forced-colors check, kept as it is.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| accessibility | packages/primitives/src/components/button.tsx:90 | Inference: `loading` sets native `disabled`, so a focused button likely loses focus while it runs (not tested). `focusableWhenDisabled` would keep it. |
