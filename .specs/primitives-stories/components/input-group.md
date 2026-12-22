# input-group

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-inputgroup--default | primitives-inputgroup--default | kept; play moved to Behaviors | 21 |
| primitives-inputgroup--default | primitives-inputgroup-behaviors--takes-typed-text | play moved | 21 |
| primitives-inputgroup--focus-ring-on-group | primitives-inputgroup-behaviors--shows-focus-ring-from-keyboard | renamed; computed style kept | 8, 15 |
| primitives-inputgroup--small | primitives-inputgroup-sizes--input-small | moved; named part then value | 1, 14 |
| primitives-inputgroup--large | primitives-inputgroup-sizes--input-large | moved; named part then value | 1, 14 |
| primitives-inputgroup--text-addon | primitives-inputgroup-layouts--text-before-input | moved, renamed | 1, 14 |
| primitives-inputgroup--text-addon | primitives-inputgroup-behaviors--places-a-start-addon-before-the-input | play moved | 21 |
| primitives-inputgroup--icon-and-text | primitives-inputgroup-layouts--icon-and-text-before-input | moved, renamed | 1, 14 |
| primitives-inputgroup--end-text | primitives-inputgroup-layouts--text-after-input | moved, renamed | 1, 14 |
| primitives-inputgroup--end-text | primitives-inputgroup-behaviors--focuses-the-input-when-an-addon-is-clicked | play moved | 21 |
| primitives-inputgroup--text-on-both-ends | primitives-inputgroup-layouts--text-on-both-sides | moved, renamed | 1 |
| primitives-inputgroup--with-button | primitives-inputgroup-layouts--button-after-input | moved, renamed | 1, 14 |
| primitives-inputgroup--with-button | primitives-inputgroup-behaviors--leaves-focus-on-a-button-in-an-addon | play moved | 21, 27 |
| primitives-inputgroup--with-textarea | primitives-inputgroup-layouts--textarea-with-footer | moved, renamed | 1, 14 |
| primitives-inputgroup--align-inline-end | primitives-inputgroup-layouts--icon-after-input | moved, renamed | 1, 14 |
| primitives-inputgroup--align-block-start | primitives-inputgroup-layouts--icon-above-input | moved, renamed | 1, 14 |
| primitives-inputgroup--align-block-end | primitives-inputgroup-layouts--icon-below-input | moved, renamed | 1, 14 |
| primitives-inputgroup--disabled | primitives-inputgroup-states--disabled | moved; one group in place of the pair | 1, 13 |
| primitives-inputgroup--disabled | primitives-inputgroup-behaviors--disabled-is-skipped-by-tab | computed opacity and data-disabled replaced by Tab | 15, 24, 25 |
| primitives-inputgroup--invalid | primitives-inputgroup-states--invalid | moved; error text linked; border color comparison removed | 13, 19, 24 |
| primitives-inputgroup--in-field | primitives-inputgroup-layouts--label-above-and-description-below | moved, renamed | 12, 14 |
| primitives-inputgroup--in-field | primitives-inputgroup-behaviors--takes-its-name-and-description-from-the-field | split | 22 |
| primitives-inputgroup--in-field | primitives-inputgroup-behaviors--marks-its-input-focused-and-filled-while-typing | split | 22 |
| primitives-inputgroup--named-group | primitives-inputgroup-behaviors--is-announced-as-a-named-group | moved, renamed; data-slot assertion dropped | 12, 23, 25 |
| primitives-inputgroup--block-addons-stack | primitives-inputgroup-behaviors--stacks-block-addons-above-and-below-the-input | renamed, back in the sidebar | 8, 15 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 18 | 25 |
| Plays | 10 | 10 |
| Tests per theme | 18 | 25 |
| Flip proof | — | 10 of 10 proved |

The "before" counts come from the old files and ids; the old tests were not run.

## Not adjusted

- `ShowsFocusRingFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/input-group.tsx:52 | `InputGroup` has no `disabled` or `size` of its own; both are set on the control inside, so a button in an addon stays enabled unless the caller disables it too. |

## Not covered by the skill

- The size belongs to the part `InputGroupInput`: named `InputSmall` and `InputLarge` (part then value), against the brief's bare `Small` and `Large`.
