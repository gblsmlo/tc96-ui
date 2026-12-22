# otp-field

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-otpfield--default | primitives-otpfield--default | kept | — |
| primitives-otpfield--with-separator | primitives-otpfield-layouts--separator-in-the-middle | moved, renamed | 12, 14 |
| primitives-otpfield--with-description | primitives-otpfield-layouts--description-below | moved, renamed | 12, 14 |
| primitives-otpfield--hidden-label | primitives-otpfield-layouts--without-label | moved, renamed | 12, 14 |
| primitives-otpfield--four-slots | primitives-otpfield-layouts--four-slots | moved | 12 |
| primitives-otpfield--recovery | primitives-otpfield-layouts--two-groups-of-four | moved, renamed (purpose name) | 12, 14 |
| primitives-otpfield--wrong-code | primitives-otpfield-states--invalid | merged into the invalid state; the code check is story logic, not the component | 13, 16 |
| primitives-otpfield--label-names-group-and-slots | primitives-otpfield-behaviors--names-its-group-and-every-slot | moved, renamed, back in the sidebar | 1, 8, 15 |
| primitives-otpfield--typing-moves-to-next-slot | primitives-otpfield-behaviors--moves-to-the-next-slot-on-typing | moved, renamed | 1, 15, 23 |
| primitives-otpfield--focus-stays-on-first-empty-slot | primitives-otpfield-behaviors--keeps-focus-on-the-first-empty-slot | moved, renamed | 1, 15, 23 |
| primitives-otpfield--paste-fills-slots | primitives-otpfield-behaviors--fills-the-slots-from-a-paste | moved, renamed | 15, 23, 27 |
| primitives-otpfield--backspace-erases-previous-slot | primitives-otpfield-behaviors--erases-the-previous-character-on-backspace | moved, renamed | 15, 23 |
| primitives-otpfield--ctrl-backspace-clears-code | primitives-otpfield-behaviors--clears-the-code-on-control-backspace | moved, renamed | 15, 23 |
| primitives-otpfield--arrow-keys-move-focus | primitives-otpfield-behaviors--moves-between-slots-with-arrows-home-and-end | moved, renamed | 15, 23 |
| primitives-otpfield--single-tab-stop | primitives-otpfield-behaviors--is-a-single-tab-stop | tabindex filter replaced by where Tab lands | 15, 25 |
| primitives-otpfield--numeric-rejects-letters | primitives-otpfield-behaviors--rejects-letters-by-default | moved, renamed | 15, 23, 27 |
| primitives-otpfield--alphanumeric-accepts-letters | primitives-otpfield-behaviors--accepts-letters-when-alphanumeric | moved, renamed | 15, 23, 27 |
| primitives-otpfield--input-mode-follows-validation-type | primitives-otpfield-behaviors--asks-for-the-keyboard-of-its-validation-type | moved, renamed | 15 |
| primitives-otpfield--normalize-value-transforms-code | primitives-otpfield-behaviors--normalizes-the-pasted-code | moved, renamed | 15, 23 |
| primitives-otpfield--complete-calls-on-value-complete | primitives-otpfield-behaviors--reports-the-completed-code | moved, renamed | 15, 27 |
| primitives-otpfield--auto-submit-sends-code | primitives-otpfield-behaviors--submits-its-form-when-complete | moved, renamed | 15, 27 |
| primitives-otpfield--mask-hides-characters | primitives-otpfield-variants--masked | look as a variant | 12, 21 |
| primitives-otpfield--mask-hides-characters | primitives-otpfield-behaviors--hides-its-characters-when-masked | play moved | 21, 23 |
| primitives-otpfield--disabled-ignores-input | primitives-otpfield-states--disabled | moved | 1 |
| primitives-otpfield--disabled-ignores-input | primitives-otpfield-behaviors--disabled-is-skipped-by-tab | play moved; data-disabled dropped | 15, 25 |
| primitives-otpfield--read-only-keeps-code | primitives-otpfield-states--read-only | moved | 1 |
| primitives-otpfield--read-only-keeps-code | primitives-otpfield-behaviors--read-only-keeps-its-code | play moved; data-readonly replaced by the readonly attribute | 23, 27 |
| primitives-otpfield--invalid-marks-every-slot | primitives-otpfield-states--invalid | moved; error text added | 1, 19 |
| primitives-otpfield--invalid-marks-every-slot | primitives-otpfield-behaviors--marks-every-slot-invalid-from-its-field | play moved; data-invalid dropped | 21, 25 |
| primitives-otpfield--filled-and-complete-state | primitives-otpfield-behaviors--marks-its-filled-slots | split | 22 |
| primitives-otpfield--filled-and-complete-state | primitives-otpfield-behaviors--marks-itself-complete-on-the-last-character | split | 22 |
| primitives-otpfield--large-size-is-taller | primitives-otpfield-sizes--large | look as a size | 12, 21 |
| primitives-otpfield--large-size-is-taller | primitives-otpfield-behaviors--grows-taller-with-the-large-size | play moved; data-size assertion dropped | 21, 25 |
| primitives-otpfield--separator-takes-no-character | primitives-otpfield-behaviors--takes-no-character-in-its-separator | moved, renamed | 15, 23 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 28 | 33 |
| Plays | 21 | 22 |
| Tests per theme | 28 | 33 |
| Flip proof | — | 22 of 22 proved |

The "before" counts come from the old files and ids; the old tests were not run.

## Not covered by the skill

- A masked field: the only proof that the characters are hidden is `type="password"`, an attribute that follows the `mask` arg. Kept, since it is what hides the text.
