# SegmentedControl

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-segmentedcontrol--default | primitives-segmentedcontrol--default | kept | — |
| primitives-segmentedcontrol--size-sm | primitives-segmentedcontrol-sizes--small | moved, full size name | 1, 14 |
| primitives-segmentedcontrol--size-lg | primitives-segmentedcontrol-sizes--large | moved, full size name | 1, 14 |
| primitives-segmentedcontrol--no-selection | primitives-segmentedcontrol-states--nothing-selected | moved, renamed | 1, 14 |
| primitives-segmentedcontrol--disabled-item | primitives-segmentedcontrol-states--disabled-item | moved | 1 |
| primitives-segmentedcontrol--with-icons | primitives-segmentedcontrol-layouts--icon-before-label | moved, renamed | 1, 14 |
| primitives-segmentedcontrol--icon-only | primitives-segmentedcontrol-layouts--without-label | moved, renamed | 1, 14 |
| primitives-segmentedcontrol--as-navigation | primitives-segmentedcontrol-layouts--navigation-links | moved, renamed; a composition with a `nav` of links | 1, 14 |
| primitives-segmentedcontrol--as-toggle-group | primitives-segmentedcontrol-layouts--toggle-buttons | moved, renamed; a composition with a toggle group | 1, 14 |
| primitives-segmentedcontrol--checks-clicked-item | primitives-segmentedcontrol-behaviors--checks-the-clicked-item | `data-checked` dropped | 15, 25, 27 |
| primitives-segmentedcontrol--indicator-follows-active-item | primitives-segmentedcontrol-behaviors--moves-the-highlight-to-the-clicked-item | renamed | 15 |
| primitives-segmentedcontrol--indicator-hidden-without-active-item | primitives-segmentedcontrol-behaviors--shows-the-highlight-only-once-an-item-is-picked | renamed; `hidden` attribute dropped | 15, 25 |
| primitives-segmentedcontrol--decorative-indicator | primitives-segmentedcontrol-behaviors--hides-the-highlight-from-assistive-technology | renamed | 15 |
| primitives-segmentedcontrol--arrow-keys-move-selection | primitives-segmentedcontrol-behaviors--moves-the-selection-with-arrow-keys | renamed | 15 |
| primitives-segmentedcontrol--indicator-follows-current-page | primitives-segmentedcontrol-behaviors--highlights-the-current-page-link | renamed | 15 |
| primitives-segmentedcontrol--rendered-item-has-no-type | primitives-segmentedcontrol-behaviors--renders-links-without-a-button-type | the `render` arg replaces the default `type="button"` (allowed mirror) | 15 |
| primitives-segmentedcontrol--passes-props-to-rendered-element | primitives-segmentedcontrol-behaviors--names-the-element-it-renders | the name is what reaches the user; `data-slot` and `data-size` dropped | 23, 25 |
| primitives-segmentedcontrol--toggle-can-be-cleared | primitives-segmentedcontrol-behaviors--clears-the-highlight-when-a-toggle-is-pressed-again | `data-pressed` dropped | 15, 25 |
| primitives-segmentedcontrol--disabled-item-ignores-click | primitives-segmentedcontrol-behaviors--disabled-item-ignores-clicks | `aria-disabled` then `fireEvent.click`; `pointer-events` style dropped | 24 |
| primitives-segmentedcontrol--sizes-grow-in-height | primitives-segmentedcontrol-behaviors--grows-taller-with-each-size | `data-size` dropped | 25 |
| primitives-segmentedcontrol--item-size-overrides-root | primitives-segmentedcontrol-behaviors--keeps-the-size-an-item-sets | heights compared; `data-size` dropped | 25 |
| primitives-segmentedcontrol--item-never-submits-by-default | primitives-segmentedcontrol-behaviors--does-not-submit-its-form-by-default | `type` attribute dropped, the click proves it | 25, 27 |
| primitives-segmentedcontrol--indicator-keeps-form-submission | primitives-segmentedcontrol-behaviors--submits-the-checked-item-with-its-form | renamed | 15, 27 |
| (new) | primitives-segmentedcontrol-behaviors--disabled-item-is-skipped-by-arrow-keys | keyboard over a disabled item | 28 |
| (new) | primitives-segmentedcontrol-behaviors--keeps-the-highlight-over-an-item-that-resizes | the component observes resizes | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 23 | 25 |
| Plays | 14 | 16 |
| Tests per theme | 23 passed | 25 passed |
| Flip proof | — | 16 of 16 proved |

## Not adjusted

- The highlight has no role (`aria-hidden`), so the plays find it by `data-slot`.

## Not covered by the skill

- One primitive rendered as radio group, toggle group or links: kept the radio group as `Default` and the other two as Layouts.
