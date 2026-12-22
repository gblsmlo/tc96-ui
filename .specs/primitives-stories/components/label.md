# label

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-label--default | primitives-label--default | kept; play moved to Behaviors | 21 |
| primitives-label--default | primitives-label-behaviors--focuses-its-control-on-click | play moved; tagName and for attribute replaced by name and focus | 23, 25 |
| primitives-label--with-required-marker | removed | the marker is drawn by the story, not by the component | 16 |
| primitives-label--as-span | removed | sets only `render`, asserts a tag and classes; `NamesAGroupWhenRenderedAsASpan` proves `render` | 3, 24 |
| primitives-label--wraps-checkbox | primitives-label-layouts--checkbox-before-text | moved, renamed | 1, 14 |
| primitives-label--wraps-checkbox | primitives-label-behaviors--checks-the-checkbox-it-wraps | play moved | 21 |
| primitives-label--beside-switch | primitives-label-layouts--switch-on-the-right | moved, renamed | 1, 14 |
| primitives-label--beside-switch | primitives-label-behaviors--toggles-the-switch-it-names | play moved | 21 |
| primitives-label--group-caption-label | primitives-label-layouts--caption-above-radio-group | moved, renamed | 1, 14 |
| primitives-label--group-caption-label | primitives-label-behaviors--names-a-group-when-rendered-as-a-span | play moved | 21 |
| primitives-label--class-name-wins | removed | proved only by class names | 24 |
| primitives-label--larger-text-on-mobile | primitives-label-behaviors--takes-a-taller-line-on-a-phone | renamed; label height in place of computed font size | 15, 24 |
| primitives-label--smaller-text-from-sm | primitives-label-behaviors--takes-a-shorter-line-on-a-desktop | renamed; label height in place of computed font size | 14, 24 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 9 | 10 |
| Plays | 9 | 6 |
| Tests per theme | 9 | 10 |
| Flip proof | — | 6 of 6 proved |

The "before" counts come from the old files and ids; the old tests were not run.

## Not adjusted

- That a caller's `className` wins over the default text color has no play any more: only a class or a computed color shows it (row 24).

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/label.tsx:12 | No required marker: a caller draws its own. Add one if the kit wants a single look for required fields. |

## Not covered by the skill

- A size that changes with the breakpoint cannot be compared inside one story (one viewport each), so both plays assert the line height in pixels.
