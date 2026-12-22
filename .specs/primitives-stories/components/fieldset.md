# fieldset

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-fieldset--default | primitives-fieldset--default | kept; play moved to Behaviors | 21 |
| primitives-fieldset--default | primitives-fieldset-behaviors--takes-its-name-from-its-legend | split; tagName, data-slot and aria-labelledby replaced by the accessible name | 22, 23, 25 |
| primitives-fieldset--default | primitives-fieldset-behaviors--leaves-its-fields-editable | split | 22 |
| primitives-fieldset--disabled | primitives-fieldset-states--disabled | moved | 1 |
| primitives-fieldset--disabled | primitives-fieldset-behaviors--disabled-is-skipped-by-tab | split; Tab lands on the neighbour | 15, 22 |
| primitives-fieldset--disabled | primitives-fieldset-behaviors--disabled-marks-its-legend-and-labels | split; found by text, not data-slot | 22, 23 |
| primitives-fieldset--nested | primitives-fieldset-layouts--nested-fieldset | moved, renamed | 1, 14 |
| primitives-fieldset--nested-disabled | primitives-fieldset-behaviors--disabled-turns-off-a-nested-fieldset | renamed, back in the sidebar | 8, 15 |
| primitives-fieldset--with-radio-group | primitives-fieldset-layouts--radio-group-below-legend | moved, renamed | 1, 14 |
| primitives-fieldset--with-radio-group | primitives-fieldset-behaviors--names-the-radio-group-inside-it | play moved; the assertion on the story's own default value dropped | 21, 25 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 5 | 10 |
| Plays | 4 | 6 |
| Tests per theme | 5 | 10 |
| Flip proof | — | 6 of 6 proved |

The "before" counts come from the old files and ids; the old tests were not run.
