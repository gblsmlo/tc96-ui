# DatePicker

## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| primitives-datepicker-api-reference--anatomy | removed | only the story draws the slot labels; the mdx canvas now shows `Default` | 16 |
| primitives-datepicker-behavior--opens-from-trigger | primitives-datepicker-behaviors--opens-from-trigger | aria-haspopup dropped, the dialog role proves it | 1, 25 |
| primitives-datepicker-behavior--picked-date-in-trigger | primitives-datepicker-behaviors--shows-the-picked-date-in-the-trigger | days found by name; data-selected replaced | 1, 15, 23 |
| primitives-datepicker-behavior--stays-open-after-pick | primitives-datepicker-behaviors--stays-open-after-a-pick | renamed | 1, 15, 23 |
| primitives-datepicker-behavior--closes-on-select | primitives-datepicker-behaviors--closes-on-select | moved | 1, 23 |
| primitives-datepicker-behavior--range-in-trigger | primitives-datepicker-behaviors--shows-the-range-in-the-trigger | renamed | 1, 15, 23 |
| primitives-datepicker-behavior--closes-on-range-end | primitives-datepicker-behaviors--closes-on-range-end | data-selected assertions replaced by the day name | 1, 23, 25 |
| primitives-datepicker-behavior--preset-moves-month | primitives-datepicker-behaviors--preset-selects-its-date | renamed | 15, 23 |
| primitives-datepicker-behavior--dropdown-navigation | primitives-datepicker-behaviors--dropdowns-jump-to-a-month | renamed | 15 |
| primitives-datepicker-behavior--escape-returns-focus | primitives-datepicker-behaviors--returns-focus-to-the-trigger-on-escape | renamed | 15 |
| primitives-datepicker-behavior--input-syncs-calendar | primitives-datepicker-behaviors--selects-the-typed-date-in-the-calendar | split | 22 |
| primitives-datepicker-behavior--input-syncs-calendar | primitives-datepicker-behaviors--writes-the-picked-day-in-the-input | split | 22 |
| primitives-datepicker-layouts--without-icon | primitives-datepicker-layouts--without-icon | same id, renders through the meta | — |
| primitives-datepicker-layouts--with-presets | primitives-datepicker-layouts--presets-before-month | renamed | 14 |
| primitives-datepicker-layouts--with-input | primitives-datepicker-layouts--trigger-inside-input | renamed | 14 |
| primitives-datepicker-playground--playground | removed | a playground: the controls of `Default` | 3 |
| primitives-datepicker-stories--default | primitives-datepicker-states--open | it rendered the calendar open | 12 |
| primitives-datepicker-stories--range | primitives-datepicker-states--range-selected | renamed to the condition | 12, 14 |
| primitives-datepicker-stories--selected | primitives-datepicker-states--selected | moved; closed, the trigger shows the date | 1 |
| primitives-datepicker-stories--caption-dropdown | primitives-datepicker-layouts--month-and-year-dropdowns | moved, named as in Calendar | 12, 14 |
| primitives-datepicker-stories--caption-dropdown-months | primitives-datepicker-layouts--month-dropdown | moved | 12, 14 |
| primitives-datepicker-stories--caption-dropdown-years | primitives-datepicker-layouts--year-dropdown | moved | 12, 14 |
| primitives-datepicker-stories--default-open-false | primitives-datepicker--default | closed is now `Default` | 2, 14 |
| primitives-datepicker-usages--due-date | primitives-datepicker-layouts--in-field | the arrangement kept, neutral text | 14 |
| primitives-datepicker-usages--due-date | primitives-datepicker-behaviors--takes-its-name-from-the-field-label | its play | 21 |
| primitives-datepicker-usages--hotel-stay | primitives-datepicker-layouts--two-months-side-by-side | the arrangement kept; product data dropped; the range text is proved by `ShowsTheRangeInTheTrigger` | 14, 21 |
| primitives-datepicker-usages--date-of-birth | removed | product rules (age, past days only); the label guarantee is in `TakesItsNameFromTheFieldLabel` | 16 |
| primitives-datepicker-usages--report-period | removed | product data (report presets); the arrangement is `PresetsBeforeMonth` | 16 |
| (new) | primitives-datepicker-behaviors--moves-focus-into-the-calendar | written | 28 |

## Result

| | Before | After |
| --- | --- | --- |
| Story files | 6 | 4 |
| Stories | 26 | 25 |
| Plays | 14 | 13 |
| Tests per theme | 26 | 25 |
| Flip proof | — | 13 of 13 proved |

## Not adjusted

- `api-reference.mdx` kept (row 29): ids, import and canvas updated. Not verified in a running Storybook or docs build.
- `.specs/date-format/design.md:189` names the removed `behavior.stories.tsx`; a historical spec, left as is.

## Not covered by the skill

- A composition with no component: `component` is `Calendar`, with `Popover`, `PopoverTrigger`, `PopoverPopup` as `subcomponents`. `Popover` is a one-line alias of the Base UI root (open state only); what a date picker configures (`mode`, `captionLayout`, `numberOfMonths`, `selected`, `onSelect`) is on `Calendar`.
- The anatomy story (slot placeholders) fits none of the five groups: removed.
- `meta.story({})` as in Calendar: `meta.story()` does not type check against the `Calendar` props union.
