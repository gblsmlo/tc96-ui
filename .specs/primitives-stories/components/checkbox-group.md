# CheckboxGroup

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-checkboxgroup--default | primitives-checkboxgroup--default | kept; its play moved | 21 |
| primitives-checkboxgroup--default | primitives-checkboxgroup-behaviors--names-the-group-of-its-checkboxes | split | 22 |
| primitives-checkboxgroup--default | primitives-checkboxgroup-behaviors--adds-a-clicked-item-to-the-value | split | 22 |
| primitives-checkboxgroup--default | primitives-checkboxgroup-behaviors--removes-a-clicked-item-from-the-value | split | 22 |
| primitives-checkboxgroup--default | primitives-checkboxgroup-behaviors--toggles-an-item-when-its-label-is-clicked | split | 22 |
| primitives-checkboxgroup--with-parent | primitives-checkboxgroup-layouts--select-all-above-items | the look | 1, 14 |
| primitives-checkboxgroup--with-parent | primitives-checkboxgroup-behaviors--checks-every-item-from-the-parent | split | 22 |
| primitives-checkboxgroup--with-parent | primitives-checkboxgroup-behaviors--clears-every-item-from-the-parent | split | 22 |
| primitives-checkboxgroup--with-parent | primitives-checkboxgroup-behaviors--restores-the-partial-selection-from-the-parent | split | 22 |
| primitives-checkboxgroup--parent-follows-items | primitives-checkboxgroup-behaviors--shows-on-the-parent-how-many-items-are-checked | renamed | 15 |
| primitives-checkboxgroup--parent-skips-disabled-item | primitives-checkboxgroup-behaviors--leaves-a-disabled-item-out-when-the-parent-checks-all | renamed | 15 |
| primitives-checkboxgroup--disabled-item | primitives-checkboxgroup-states--disabled-item | the look | 1 |
| primitives-checkboxgroup--disabled-item | primitives-checkboxgroup-behaviors--disabled-item-ignores-clicks | `aria-disabled` then `fireEvent.click`; `data-disabled` dropped | 21, 25 |
| primitives-checkboxgroup--disabled | primitives-checkboxgroup-states--disabled | the look | 1 |
| primitives-checkboxgroup--disabled | primitives-checkboxgroup-behaviors--disabled-ignores-clicks | `aria-disabled` then `fireEvent.click`; `data-disabled` dropped | 21, 25 |
| primitives-checkboxgroup--in-field | primitives-checkboxgroup-layouts--inside-a-field | the look | 1, 14 |
| primitives-checkboxgroup--in-field | primitives-checkboxgroup-behaviors--takes-its-name-and-description-from-the-field | split | 22 |
| primitives-checkboxgroup--in-field | primitives-checkboxgroup-behaviors--marks-itself-as-dirty-after-a-change | split | 22 |
| primitives-checkboxgroup--in-field | primitives-checkboxgroup-behaviors--marks-itself-as-filled-only-while-an-item-is-checked | split; now proves both directions | 22 |
| primitives-checkboxgroup--nested | primitives-checkboxgroup-layouts--nested-groups | the look | 1, 14 |
| primitives-checkboxgroup--nested | primitives-checkboxgroup-behaviors--shows-nested-selection-on-each-parent | the play | 21 |
| primitives-checkboxgroup--submits-checked-values | primitives-checkboxgroup-behaviors--submits-the-checked-values-with-its-form | renamed | 15, 27 |
| primitives-checkboxgroup--keyboard-toggle | primitives-checkboxgroup-behaviors--toggles-the-focused-item-with-space | split | 22 |
| primitives-checkboxgroup--keyboard-toggle | primitives-checkboxgroup-behaviors--reaches-each-item-with-tab | split | 22 |
| (new) | primitives-checkboxgroup-behaviors--disabled-item-is-skipped-by-tab | keyboard over a disabled item | 28 |
| (new) | primitives-checkboxgroup-behaviors--disabled-is-skipped-by-tab | keyboard over a disabled group | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 10 | 26 |
| Plays | 10 | 20 |
| Tests per theme | 10 passed | 26 passed |
| Flip proof | — | 20 of 20 proved |
