# Autocomplete

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-autocomplete--default | primitives-autocomplete--default | kept | — |
| primitives-autocomplete-behaviors--filters-as-you-type | primitives-autocomplete-behaviors--filters-as-you-type | kept | — |
| primitives-autocomplete-behaviors--announces-when-nothing-matches | primitives-autocomplete-behaviors--announces-when-nothing-matches | kept | — |
| primitives-autocomplete-behaviors--marks-the-input-while-the-list-is-empty | primitives-autocomplete-behaviors--marks-the-input-while-the-list-is-empty | kept | — |
| primitives-autocomplete-behaviors--keeps-free-text | primitives-autocomplete-behaviors--keeps-free-text | kept | — |
| primitives-autocomplete-behaviors--fills-input-on-select | primitives-autocomplete-behaviors--fills-input-on-select | kept | — |
| primitives-autocomplete-behaviors--highlighting-keeps-the-typed-text | primitives-autocomplete-behaviors--highlighting-keeps-the-typed-text | kept | — |
| primitives-autocomplete-behaviors--click-does-not-open | primitives-autocomplete-behaviors--click-does-not-open | kept | — |
| primitives-autocomplete-behaviors--arrow-down-opens | primitives-autocomplete-behaviors--arrow-down-opens | kept | — |
| primitives-autocomplete-behaviors--opens-from-trigger | primitives-autocomplete-behaviors--opens-from-trigger | kept | — |
| primitives-autocomplete-behaviors--closes-on-escape | primitives-autocomplete-behaviors--closes-on-escape | kept | — |
| primitives-autocomplete-behaviors--clears-text | primitives-autocomplete-behaviors--clears-text | kept | — |
| primitives-autocomplete-behaviors--trigger-hides-while-clear-shows | primitives-autocomplete-behaviors--trigger-hides-while-clear-shows | kept | — |
| primitives-autocomplete-behaviors--completes-inline | primitives-autocomplete-behaviors--completes-inline | kept | — |
| primitives-autocomplete-behaviors--auto-highlights-first-match | primitives-autocomplete-behaviors--auto-highlights-first-match | kept | — |
| primitives-autocomplete-behaviors--groups-follow-the-filter | primitives-autocomplete-behaviors--groups-follow-the-filter | kept | — |
| primitives-autocomplete-behaviors--limits-the-list | primitives-autocomplete-behaviors--limits-the-list | kept | — |
| primitives-autocomplete-behaviors--announces-how-many-more-match | primitives-autocomplete-behaviors--announces-how-many-more-match | kept | — |
| primitives-autocomplete-behaviors--disabled-is-skipped-by-tab | primitives-autocomplete-behaviors--disabled-is-skipped-by-tab | kept | — |
| primitives-autocomplete-behaviors--named-and-described-by-the-field | primitives-autocomplete-behaviors--takes-its-name-and-description-from-the-field | renamed | 15 |
| primitives-autocomplete-behaviors--submits-the-picked-option | primitives-autocomplete-behaviors--submits-the-picked-option | kept | — |
| primitives-autocomplete-behaviors--submits-free-text | primitives-autocomplete-behaviors--submits-free-text | kept | — |
| primitives-autocomplete-behaviors--start-icon-is-hidden-from-assistive-tech | primitives-autocomplete-behaviors--start-icon-is-hidden-from-assistive-tech | kept | — |
| primitives-autocomplete-behaviors--each-size-is-taller-than-the-last | primitives-autocomplete-behaviors--each-size-is-taller-than-the-last | kept | — |
| primitives-autocomplete-layouts--grouped-options | primitives-autocomplete-layouts--grouped-options | kept | — |
| primitives-autocomplete-layouts--status-under-the-list | primitives-autocomplete-layouts--status-under-the-list | kept | — |
| primitives-autocomplete-layouts--in-field | primitives-autocomplete-layouts--in-field | kept | — |
| primitives-autocomplete-layouts--icon-at-start | primitives-autocomplete-layouts--icon-at-start | kept | — |
| primitives-autocomplete-layouts--trigger-at-end | primitives-autocomplete-layouts--trigger-at-end | kept | — |
| primitives-autocomplete-layouts--clear-at-end | primitives-autocomplete-layouts--clear-at-end | kept | — |
| primitives-autocomplete-sizes--small | primitives-autocomplete-sizes--small | kept | — |
| primitives-autocomplete-sizes--large | primitives-autocomplete-sizes--large | kept | — |
| primitives-autocomplete-states--open | primitives-autocomplete-states--open | kept | — |
| primitives-autocomplete-states--empty | primitives-autocomplete-states--empty | kept | — |
| primitives-autocomplete-states--disabled-option | primitives-autocomplete-states--disabled-option | kept | — |
| primitives-autocomplete-states--disabled | primitives-autocomplete-states--disabled | kept | — |
| primitives-autocomplete-states--invalid | primitives-autocomplete-states--invalid | kept | — |
| (new) | primitives-autocomplete-layouts--popup-on-top | written | 28 |
| (new) | primitives-autocomplete-layouts--popup-on-right | written | 28 |
| (new) | primitives-autocomplete-layouts--popup-on-left | written | 28 |
| (new) | primitives-autocomplete-layouts--popup-aligned-to-center | written | 28 |
| (new) | primitives-autocomplete-layouts--popup-aligned-to-end | written | 28 |
| (new) | primitives-autocomplete-behaviors--disabled-option-ignores-enter | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 37 | 43 |
| Plays | 23 | 24 |
| Tests per theme | 37 | 43 |
| Flip proof | — | 24 of 24 proved |

Also: the preview import moved after the package imports in every file (brief, Imports); `MarksTheInputWhileTheListIsEmpty`, `ClearsText` and `AnnouncesHowManyMoreMatch` ended on a cleanup or a `waitFor` and were `not proved`: the guarantee is now the last `expect`.

## Not adjusted

- `StartIconIsHiddenFromAssistiveTech` uses `querySelector('svg')`: the icon has no role.
- `mode="inline"` and `mode="none"` have no Behaviors story.
