# SelectButton

New folder, split from `select/` (row 5). Old stories are mapped in select.md.

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| (new) | primitives-selectbutton--default | from Select `SelectButton as trigger` | 5 |
| (new) | primitives-selectbutton-sizes--small | written | 28 |
| (new) | primitives-selectbutton-sizes--large | written | 28 |
| (new) | primitives-selectbutton-states--selected | written | 28 |
| (new) | primitives-selectbutton-states--disabled | written | 28 |
| (new) | primitives-selectbutton-behaviors--shows-the-value-picked-in-its-combobox | from Select `select-button-shows-combobox-value` | 5 |
| (new) | primitives-selectbutton-behaviors--marks-the-selected-option-at-the-end | from Select `select-button-check-on-the-right` | 5 |
| (new) | primitives-selectbutton-behaviors--disabled-is-skipped-by-tab | written | 28 |

## Result

8 stories, 3 plays, 8 tests per theme, 3 of 3 proved.

## Not adjusted

- `querySelector('svg')` in `MarksTheSelectedOptionAtTheEnd`: the check mark has no role.
