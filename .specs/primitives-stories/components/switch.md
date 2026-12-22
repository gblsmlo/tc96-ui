# Switch

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-switch--default | primitives-switch--default | kept; its play moved; neutral text | 21 |
| primitives-switch--default | primitives-switch-behaviors--toggles-on-click | split | 22 |
| primitives-switch--default | primitives-switch-behaviors--slides-the-thumb-to-the-end-when-on | split; `data-checked` dropped | 22, 25, 26 |
| primitives-switch--default | primitives-switch-behaviors--toggles-when-its-label-is-clicked | split | 22 |
| primitives-switch--checked | primitives-switch-states--checked | moved | 1 |
| primitives-switch--sizes | primitives-switch-sizes--all | renamed, `!test` `!manifest` | 11 |
| primitives-switch--sizes | primitives-switch-behaviors--keeps-the-track-in-proportion-to-the-thumb | the play | 21 |
| primitives-switch--rtl | primitives-switch-layouts--right-to-left | the look | 1, 14 |
| primitives-switch--rtl | primitives-switch-behaviors--slides-the-thumb-the-other-way-in-right-to-left | the play | 21 |
| primitives-switch--with-description | primitives-switch-layouts--description-below-label | the look | 1, 14 |
| primitives-switch--with-description | primitives-switch-behaviors--is-described-by-the-text-under-its-label | split; accessible description in place of the id attribute | 22, 25 |
| primitives-switch--with-description | primitives-switch-behaviors--toggles-when-a-label-linked-by-id-is-clicked | split | 22 |
| primitives-switch--at-end | primitives-switch-layouts--switch-after-label | moved, renamed | 1, 14 |
| primitives-switch--without-visible-label | primitives-switch-layouts--without-label | moved, renamed | 1, 14 |
| primitives-switch--as-card | primitives-switch-layouts--bordered-card | moved, renamed | 1, 14 |
| primitives-switch--in-field | primitives-switch-layouts--inside-a-field | moved, renamed | 1, 14 |
| primitives-switch--disabled | primitives-switch-states--disabled | the look | 1 |
| primitives-switch--disabled | primitives-switch-behaviors--disabled-ignores-clicks | split; `fireEvent.click` | 22 |
| primitives-switch--disabled | primitives-switch-behaviors--disabled-is-skipped-by-tab | split; asserts where focus lands | 22 |
| primitives-switch--read-only | primitives-switch-states--read-only | the look; `defaultChecked` dropped (two differences) | 1, 13 |
| primitives-switch--read-only | primitives-switch-behaviors--read-only-ignores-clicks | split | 22 |
| primitives-switch--read-only | primitives-switch-behaviors--read-only-ignores-keys | split | 22 |
| primitives-switch--required | primitives-switch-behaviors--does-not-submit-a-form-while-required-and-off | split; `data-invalid` dropped | 22, 25 |
| primitives-switch--required | primitives-switch-behaviors--submits-a-form-once-a-required-switch-is-on | split | 22 |
| primitives-switch--submits-its-value | primitives-switch-behaviors--submits-its-value-with-its-form | split | 22, 27 |
| primitives-switch--submits-its-value | primitives-switch-behaviors--submits-its-unchecked-value-when-off | split | 22, 27 |
| primitives-switch--keyboard-toggle | primitives-switch-behaviors--toggles-on-space | split | 22 |
| primitives-switch--keyboard-toggle | primitives-switch-behaviors--toggles-on-enter | split | 22 |
| primitives-switch--keyboard-toggle | primitives-switch-behaviors--shows-focus-ring-from-keyboard | split; computed style kept | 22, 24 |
| (new) | primitives-switch-sizes--small | the size the old `Sizes` showed | 28 |
| (new) | primitives-switch-behaviors--keeps-its-state-when-controlled | controlled value | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 14 | 31 |
| Plays | 9 | 19 |
| Tests per theme | 14 passed | 30 passed |
| Flip proof | — | 19 of 19 proved |

## Not adjusted

- `ShowsFocusRingFromKeyboard` reads a computed style: the pseudo-states addon is not installed (#900).
- The thumb has no role, so the plays find it by `data-slot`.

## Component suggestions

| Kind | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/switch.tsx:18 | The size is only reachable by overriding `--thumb-size` in a class, and the doc comment lists no sizes. Add a `size` prop or document the values. |
| accessibility | packages/primitives/src/components/switch.tsx:18 | No invalid look: a required switch left off is marked only by `aria-invalid` and the field's error text. |
