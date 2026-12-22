# textarea

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-textarea--default | primitives-textarea--default | kept; its play moved to Behaviors | 21 |
| primitives-textarea--default | primitives-textarea-behaviors--grows-and-shrinks-with-its-content | play moved | 21 |
| primitives-textarea--small | primitives-textarea-sizes--small | moved | 1 |
| primitives-textarea--large | primitives-textarea-sizes--large | moved | 1 |
| primitives-textarea--disabled | primitives-textarea-states--disabled | moved; play to Behaviors | 1, 21 |
| primitives-textarea--disabled | primitives-textarea-behaviors--disabled-is-skipped-by-tab | play moved, asserts where focus lands; data-disabled attribute dropped | 21, 25 |
| primitives-textarea--invalid | primitives-textarea-states--invalid | moved; error text linked | 1, 19 |
| primitives-textarea--unstyled | primitives-textarea-variants--unstyled | moved; class assertions removed | 1, 24 |
| primitives-textarea--with-label | primitives-textarea-layouts--label-above | moved, renamed | 12, 14 |
| primitives-textarea--with-label | primitives-textarea-behaviors--focuses-from-its-label | play moved | 21 |
| primitives-textarea--in-field | primitives-textarea-layouts--label-above-and-description-below | moved, renamed | 12, 14 |
| primitives-textarea--in-field | primitives-textarea-behaviors--takes-its-name-and-description-from-the-field | play moved | 21 |
| primitives-textarea--with-button | primitives-textarea-layouts--button-below | moved, renamed | 12, 14 |
| primitives-textarea--in-form | primitives-textarea-layouts--field-and-submit-button | moved, renamed | 12, 14 |
| primitives-textarea--in-form | primitives-textarea-behaviors--shows-the-error-when-submitted-empty | play moved; data-invalid dropped, aria-invalid kept | 21, 25, 27 |
| primitives-textarea--enter-adds-line-in-form | primitives-textarea-behaviors--adds-a-line-on-enter-without-submitting | renamed; validity attributes replaced by the absent error text | 15, 25, 27 |
| primitives-textarea--submits-value-with-form | primitives-textarea-behaviors--submits-its-value-with-the-form | renamed, back in the sidebar | 8, 15, 27 |
| primitives-textarea--sizes-order-heights | primitives-textarea-behaviors--grows-taller-with-each-size | bounding box in place of computed style | 24 |
| primitives-textarea--rows-keep-content-height | primitives-textarea-behaviors--keeps-its-height-whatever-the-rows | bounding box | 15, 24 |
| primitives-textarea--number-size | primitives-textarea-behaviors--keeps-the-default-height-for-a-number-size | mirrored attributes dropped, height kept | 24, 25 |
| primitives-textarea--class-name-on-wrapper | primitives-textarea-behaviors--narrows-with-a-width-class | class assertions replaced by a width comparison | 24 |
| primitives-textarea--style-on-textarea | primitives-textarea-behaviors--grows-to-the-minimum-height-of-its-style | toHaveStyle replaced by a bounding box | 24 |
| primitives-textarea--field-disables-textarea | primitives-textarea-behaviors--is-disabled-by-its-field | renamed; Tab lands on the neighbour | 15, 25 |
| primitives-textarea--field-state-attributes | primitives-textarea-behaviors--marks-itself-focused-while-focused | split | 22 |
| primitives-textarea--field-state-attributes | primitives-textarea-behaviors--marks-itself-dirty-and-filled-after-typing | split | 22 |
| primitives-textarea--field-state-attributes | primitives-textarea-behaviors--marks-itself-touched-and-valid-after-leaving | split | 22 |
| (new) | primitives-textarea-behaviors--reports-what-is-typed | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 19 | 27 |
| Plays | 15 | 17 |
| Tests per theme | 19 | 27 |
| Flip proof | — | 17 of 17 proved |

The "before" counts come from the old files and ids; the old tests were not run.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/textarea.tsx:12 | `size` accepts any number, which only reaches `data-size` and changes nothing visible. Drop `number` or define what it does. |
