# Toolbar

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-toolbar--default | primitives-toolbar--default | kept; its play moved | 21 |
| primitives-toolbar--default | primitives-toolbar-behaviors--names-the-toolbar-and-its-groups | the play of `Default`; `data-orientation` dropped | 21, 25 |
| primitives-toolbar--without-separators | primitives-toolbar-layouts--without-separators | moved | 1 |
| primitives-toolbar--without-groups | primitives-toolbar-layouts--without-groups | moved | 1 |
| primitives-toolbar--separators | primitives-toolbar-behaviors--draws-vertical-separators-in-a-row | split; comparisons in place of the margin numbers | 21, 22 |
| primitives-toolbar--separators | primitives-toolbar-behaviors--draws-horizontal-separators-in-a-column | split | 21, 22 |
| primitives-toolbar--vertical | primitives-toolbar-layouts--stacked-controls | the look | 1, 14 |
| primitives-toolbar--vertical | primitives-toolbar-behaviors--uses-up-and-down-arrows-when-vertical | the play | 21 |
| primitives-toolbar--single-tab-stop | primitives-toolbar-behaviors--is-a-single-tab-stop | renamed | 15 |
| primitives-toolbar--tab-return | primitives-toolbar-behaviors--returns-focus-to-the-last-item-on-shift-tab | renamed | 15 |
| primitives-toolbar--arrow-keys | primitives-toolbar-behaviors--moves-focus-with-left-and-right-arrows | renamed | 15 |
| primitives-toolbar--other-keys | primitives-toolbar-behaviors--keeps-focus-on-up-down-home-and-end-keys | renamed | 14 |
| primitives-toolbar--merged-classes | primitives-toolbar-behaviors--applies-the-class-of-an-item-to-its-element | width compared with a sibling; class assertion dropped | 24 |
| primitives-toolbar--loop-focus | primitives-toolbar-behaviors--wraps-focus-at-the-ends | renamed | 14 |
| primitives-toolbar--no-loop-focus | primitives-toolbar-behaviors--stops-at-the-ends-without-loop-focus | renamed | 14 |
| primitives-toolbar--disabled | primitives-toolbar-states--disabled | the look | 1 |
| primitives-toolbar--disabled | primitives-toolbar-behaviors--announces-every-control-as-disabled | the play; `data-disabled` dropped | 21, 25 |
| primitives-toolbar--disabled-arrow-order | primitives-toolbar-behaviors--disabled-items-stay-reachable-by-arrow-keys | renamed | 15 |
| primitives-toolbar--disabled-clicks | primitives-toolbar-behaviors--disabled-ignores-clicks | `aria-disabled` then `fireEvent.click` (#910, #341) | 15, 27 |
| primitives-toolbar--disabled-input | primitives-toolbar-behaviors--disabled-input-ignores-typing | renamed | 15 |
| primitives-toolbar--disabled-group | primitives-toolbar-states--disabled-group | the look | 1 |
| primitives-toolbar--disabled-group | primitives-toolbar-behaviors--disables-only-the-items-of-a-disabled-group | the play; `data-disabled` dropped | 21, 25 |
| primitives-toolbar--not-focusable | removed | attributes; `SkipsADisabledItemThatIsNotFocusable` asserts it is natively disabled and skipped | 25 |
| primitives-toolbar--skipped-item | primitives-toolbar-behaviors--skips-a-disabled-item-that-is-not-focusable | renamed | 15 |
| primitives-toolbar--dimmed-items | removed | asserted opacity 1 on a disabled focusable item, outdated by #341 (it shows 64%); computed style. The look is `DisabledItem` | 24 |
| primitives-toolbar--with-input | primitives-toolbar-layouts--search-input-before-action | the look | 1, 14 |
| primitives-toolbar--with-input | primitives-toolbar-behaviors--moves-the-caret-in-the-input-before-leaving-it | the play | 21 |
| primitives-toolbar--input-selection | primitives-toolbar-behaviors--selects-the-text-on-arriving-at-the-input | renamed | 15 |
| primitives-toolbar--with-link | primitives-toolbar-layouts--link-before-groups | the look | 1, 14 |
| primitives-toolbar--with-link | primitives-toolbar-behaviors--reaches-its-link-with-arrow-keys | the play | 21 |
| primitives-toolbar--disabled-link | primitives-toolbar-behaviors--keeps-its-link-enabled-when-disabled | renamed; `data-disabled` dropped | 15, 25 |
| primitives-toolbar--rendered-items | primitives-toolbar-behaviors--toggles-a-toggle-rendered-as-an-item | split | 22 |
| primitives-toolbar--rendered-items | primitives-toolbar-behaviors--calls-the-handler-of-a-button-item | split | 22, 27 |
| primitives-toolbar--item-slots | removed | only `data-slot` attributes | 23, 25 |
| (new) | primitives-toolbar-states--disabled-item | one disabled item | 28 |
| (new) | primitives-toolbar-behaviors--disabled-ignores-space | keyboard press while disabled | 28 |
| (new) | primitives-toolbar-behaviors--disabled-ignores-enter | keyboard press while disabled | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 26 | 34 |
| Plays | 24 | 25 |
| Tests per theme | 24 passed, 2 failed (`DisabledClicks`, `DimmedItems`, #910) | 34 passed |
| Flip proof | — | 25 of 25 proved |

## Component suggestions

| Kind | file:line | Suggestion |
| --- | --- | --- |
| API | packages/primitives/src/components/toolbar.tsx:15 | `orientation="vertical"` changes the keys and the separators but not the layout: the root and the group need a `flex-col` class from the caller. |
