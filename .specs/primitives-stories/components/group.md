# group

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-group--default | primitives-group--default | kept; play moved to Behaviors | 21 |
| primitives-group--default | primitives-group-behaviors--joins-its-controls-into-one-row | border and radius reads removed; positions kept | 21, 24 |
| primitives-group--vertical | primitives-group-layouts--stacked-controls | moved, named by where things go | 1, 14 |
| primitives-group--vertical | primitives-group-behaviors--joins-its-controls-into-one-column | play; `data-orientation` and border reads removed | 21, 24, 25 |
| primitives-group--with-text | primitives-group-layouts--text-before-actions | moved, renamed | 1, 14 |
| primitives-group--with-input | primitives-group-layouts--button-before-input | moved, renamed | 1, 14 |
| primitives-group--with-input | primitives-group-behaviors--keeps-its-controls-usable | play; module `fn()` became a story arg | 21, 27 |
| primitives-group--text-as-label | primitives-group-layouts--text-after-input | moved, renamed | 1, 14 |
| primitives-group--text-as-label | primitives-group-behaviors--focuses-the-input-from-its-text-label | play; tag, `data-slot` and typing checks removed | 21, 24, 25 |
| primitives-group--nested | primitives-group-layouts--nested-groups | moved, renamed | 1, 14 |
| primitives-group--nested | primitives-group-behaviors--spaces-nested-groups-apart | play | 21 |
| primitives-group--orientation-attribute | removed | asserted only `data-orientation`, a mirror of the arg | 25 |
| primitives-group--mixed-children | primitives-group-layouts--plain-element-beside-control | computed border and radius removed; the look stays as a story | 24 |
| primitives-group--default-separator | primitives-group-behaviors--draws-a-vertical-separator-by-default | moved, renamed; `data-orientation` dropped | 8, 15, 25 |
| primitives-group--tab-stops | primitives-group-behaviors--keeps-each-control-its-own-tab-stop | moved, renamed | 8, 15 |
| primitives-group--no-arrow-keys | primitives-group-behaviors--keeps-focus-in-place-on-arrow-keys | moved, renamed | 8, 15 |
| primitives-group--focus-on-top | primitives-group-behaviors--raises-the-focused-control-above-its-neighbours | moved, renamed | 8, 15 |
| primitives-group--focus-ring | primitives-group-behaviors--colors-the-separator-beside-the-focused-input | moved, renamed | 8, 15 |

## Result

| | Before | After |
| --- | --- | --- |
| Stories | 13 | 17 |
| Plays | 11 | 10 |
| Tests per theme | 13 | 17 |
| Flip proof | — | 10 of 10 proved |

## Not adjusted

- `RaisesTheFocusedControlAboveItsNeighbours` (`z-index`) and `ColorsTheSeparatorBesideTheFocusedInput` (background colour) read computed styles: focus looks, pseudo-states addon not installed (#900).
- The look of a child with no `data-slot` (`PlainElementBesideControl`) is no longer asserted.

## Not covered by the skill

- `GroupText` and `GroupSeparator` meet the three conditions for a folder of their own (own export and props, read no context) but are only meant inside a `Group`: left in `subcomponents`.
