# form

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-form-behaviors--invalid-submit-shows-the-error-and-does-not-submit | primitives-form-behaviors--invalid-submit-shows-the-error-and-does-not-submit | kept | — |
| primitives-form-behaviors--invalid-submit-focuses-the-first-invalid-field | primitives-form-behaviors--invalid-submit-focuses-the-first-invalid-field | kept | — |
| primitives-form-behaviors--valid-submit-calls-on-form-submit-with-the-values | primitives-form-behaviors--valid-submit-calls-on-form-submit-with-the-values | kept | — |
| primitives-form-behaviors--server-error-clears-when-the-value-changes | primitives-form-behaviors--server-error-clears-when-the-value-changes | named guarantee asserted last | weak |
| primitives-form-behaviors--validates-on-submit | primitives-form-behaviors--validates-on-submit | kept | — |
| primitives-form-behaviors--submit-error-clears-when-the-value-changes | primitives-form-behaviors--submit-error-clears-when-the-value-changes | kept | — |
| primitives-form-behaviors--validates-on-blur | primitives-form-behaviors--validates-on-blur | trailing `not.toHaveBeenCalled` removed: no submit happens in the setup | weak |
| primitives-form-behaviors--validates-on-change | primitives-form-behaviors--validates-on-change | kept | — |
| primitives-form-behaviors--validates-through-actions-ref | primitives-form-behaviors--validates-through-actions-ref | trailing `not.toHaveBeenCalled` removed: the button does not submit | weak |
| primitives-form-behaviors--invalid-submit-does-not-call-on-submit | primitives-form-behaviors--invalid-submit-does-not-call-on-submit | kept | — |
| primitives-form-behaviors--valid-submit-calls-on-submit | primitives-form-behaviors--valid-submit-calls-on-submit | kept | — |
| primitives-form-behaviors--error-children-replace-errors | primitives-form-behaviors--error-children-replace-errors | kept | — |
| primitives-form--default | primitives-form--default | kept | — |
| primitives-form-layouts--stacked-fields | primitives-form-layouts--stacked-fields | kept | — |
| primitives-form-layouts--button-beside-the-field | primitives-form-layouts--button-beside-the-field | kept | — |
| primitives-form-layouts--inside-dialog | primitives-form-layouts--inside-dialog | kept | — |
| primitives-form-states--server-error | primitives-form-states--server-error | kept | — |

Every file: packages imported before the preview, meta keys in the order of the brief.

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 17 | 17 |
| Plays | 12 | 12 |
| Tests per theme | 17 | 17 |
| Flip proof | not run | 12 of 12 proved |
