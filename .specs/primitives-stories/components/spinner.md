# spinner

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-spinner--default | primitives-spinner--default | kept | — |
| primitives-spinner--small | primitives-spinner-sizes--size-16 | moved, named by the pixels of its class | 1, 14 |
| primitives-spinner--large | primitives-spinner-sizes--size-32 | moved, named by the pixels of its class | 1, 14 |
| primitives-spinner--beside-label | primitives-spinner-layouts--beside-text | moved, renamed | 1, 14 |
| primitives-spinner--in-input-addon | primitives-spinner-layouts--in-input-addon | moved | 1 |
| primitives-spinner--in-place-of-content | primitives-spinner-layouts--in-place-of-content | moved | 1 |
| primitives-spinner--announced-as-status | primitives-spinner-behaviors--is-announced-as-a-status-named-loading | moved, renamed, back in the sidebar | 8, 15, 23 |
| primitives-spinner--named-by-label | primitives-spinner-behaviors--takes-the-name-of-its-work | moved, renamed, back in the sidebar | 8, 15, 23 |
| primitives-spinner--spins | primitives-spinner-behaviors--keeps-spinning | running animation in place of computed style; duration and easing dropped | 8, 24 |
| primitives-spinner--default-size | primitives-spinner-behaviors--is-twenty-four-pixels-by-default | moved, renamed; measured with the turn at rest | 8, 15, 26 |
| primitives-spinner--size-class-merges-with-spin | primitives-spinner-behaviors--keeps-spinning-with-a-size-class | class assertion replaced by the running animation; measured at rest | 8, 24, 26 |
| primitives-spinner--sized-by-parent | primitives-spinner-behaviors--takes-the-size-its-button-gives-icons | moved, renamed; compared with the default in place of 18px | 8, 15, 21 |
| primitives-spinner--follows-text-color | removed | asserted computed colours only; `Variants/DestructiveText` keeps the look | 24 |
| (new) | primitives-spinner-variants--destructive-text | the colour it takes from the text, set by class | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 13 | 13 |
| Plays | 7 | 6 |
| Tests per theme | 13 | 13 |
| Flip proof | not run | 6 of 6 proved |

## Not adjusted

- `TakesTheSizeItsButtonGivesIcons` uses `querySelector`: the neighbour icon is `aria-hidden` and has no role.
- Not verified: the colour of `DestructiveText`, and that the colour follows the text (the old computed-style play is gone). The rotation under `prefers-reduced-motion` has no story.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| accessibility | packages/primitives/src/components/spinner.tsx:21 | The rotation does not stop under `prefers-reduced-motion`; the doc comment asks the caller to add `motion-reduce:animate-none`. Consider doing it in the component. |
| API | packages/primitives/src/components/spinner.tsx:7 | The doc comment lists no sizes for the `size-*` class. |

## Not covered by the skill

- A size of something that never stops moving: the play pauses the animation at its first frame before measuring.
