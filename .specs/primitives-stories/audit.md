# Primitive stories: audit before and after

- **Status:** done on the branch `refactor/primitives-stories-csf4`, waiting for its pull request.
- **Date:** 2026-12-22
- **Origin:** the owner asked for the stories of every primitive to be audited against the `sb-writer` skill, moved from CSF 3 to CSF 4 and refactored, with full size names in the sidebar.
- **Base:** `main` at `a4b0da45`.

## Result

| | Before | After |
| --- | --- | --- |
| Components with stories | 62 | 67 |
| Story files | 121 | 305 |
| Files in CSF 4 | 0 | 305 |
| Stories | 1054 | 1610 |
| Plays | 708 | 838 |
| Divergences from the skill | 2521 | 37 |
| Tests, light theme | 1049 passed, 2 failed | 1598 passed, 0 failed |
| Tests, dark theme | 1049 passed, 2 failed | 1598 passed, 0 failed |

- The 12 stories not in the test count are the side-by-side `All` stories, tagged `!test` as the skill asks: each value has a tested story of its own.
- The two failures of the base were the Toolbar plays of #910. In the dark theme, Sheet and Drawer needed a second run on the base.
- `Sidebar`, `PropertyMeta`, `SelectButton`, `GaugeRing` and `GaugeStack` had no stories of their own.
- Every play was run a second time with its last assertion inverted, and failed as it should.

## Divergences by rule

Counted by a script on the syntax tree of the story files. The row is the one of the audit table of the `storybook-audit` skill.

| Divergence | Row | Before | After |
| --- | --- | --- | --- |
| story outside its group file | 1 | 709 | 0 |
| play outside Behaviors | 21 | 580 | 0 |
| within(canvasElement) in place of canvas | plays | 349 | 0 |
| !dev on a story | 8 | 313 | 0 |
| file in CSF 3 | CSF | 121 | 0 |
| query by selector or data-slot | 23 | 78 | 22 |
| computed style in a play | 24 | 76 | 14 |
| helper under another name | 6 | 53 | 0 |
| module-level fn() | 27 | 50 | 0 |
| root without autodocs | 9 | 46 | 0 |
| layout: 'centered' repeats the preview | 17 | 44 | 0 |
| step in a play | 22 | 29 | 0 |
| class in a play | 24 | 24 | 0 |
| abbreviated or prefixed size name | 14 | 24 | 0 |
| play with no expect of its own | weak | 7 | 0 |
| group is not one of the five | 1 | 6 | 0 |
| playground | 3 | 4 | 0 |
| no Default | 2 | 3 | 0 |
| no one-line description | 20 | 3 | 0 |
| mdx page | 29 | 1 | 1 |
| !dev on the meta | 8 | 1 | 0 |

The 37 that remain are kept on purpose; the reason of each is under "Not adjusted" in the report of its component:

- **Query by selector or `data-slot` (22):** the element is hidden from assistive technology or has no role, so no role or label finds it.
- **Computed style in a play (14):** the look of keyboard focus and one pointer cursor. A picture of them needs the pseudo-states addon (#900).
- **MDX page (1):** `date-picker/api-reference.mdx` documents a composition that has no component.

## By component

Each report maps every old story id to its new one, with the reason for each story that was removed (30 in all).

| Component | Stories before | Stories after | Plays before | Plays after | Divergences before | Divergences after |
| --- | --- | --- | --- | --- | --- | --- |
| [accordion](components/accordion.md) | 27 | 29 | 25 | 23 | 108 | 1 |
| [alert-dialog](components/alert-dialog.md) | 26 | 27 | 16 | 17 | 6 | 0 |
| [alert](components/alert.md) | 16 | 17 | 6 | 7 | 4 | 0 |
| [autocomplete](components/autocomplete.md) | 37 | 43 | 23 | 24 | 6 | 1 |
| [avatar-group](components/avatar-group.md) | 10 | 9 | 3 | 3 | 8 | 0 |
| [avatar](components/avatar.md) | 17 | 16 | 11 | 11 | 10 | 0 |
| [badge](components/badge.md) | 18 | 20 | 6 | 8 | 9 | 2 |
| [breadcrumb](components/breadcrumb.md) | 15 | 15 | 9 | 9 | 4 | 0 |
| [button](components/button.md) | 27 | 28 | 8 | 8 | 14 | 0 |
| [calendar](components/calendar.md) | 22 | 24 | 7 | 9 | 5 | 0 |
| [card-frame](components/card-frame.md) | 7 | 7 | 2 | 2 | 4 | 0 |
| [card](components/card.md) | 14 | 14 | 8 | 6 | 11 | 0 |
| [checkbox-group](components/checkbox-group.md) | 10 | 26 | 10 | 20 | 41 | 0 |
| [checkbox](components/checkbox.md) | 20 | 21 | 11 | 12 | 4 | 0 |
| [collapsible](components/collapsible.md) | 12 | 17 | 9 | 11 | 36 | 0 |
| [combobox](components/combobox.md) | 27 | 42 | 14 | 21 | 79 | 1 |
| [container](components/container.md) | 3 | 11 | 3 | 4 | 13 | 0 |
| [context-menu](components/context-menu.md) | 19 | 55 | 19 | 27 | 63 | 1 |
| [date-picker](components/date-picker.md) | 26 | 25 | 14 | 13 | 51 | 1 |
| [dialog](components/dialog.md) | 18 | 31 | 14 | 18 | 56 | 0 |
| [drawer](components/drawer.md) | 51 | 65 | 33 | 39 | 138 | 1 |
| [empty](components/empty.md) | 14 | 16 | 9 | 7 | 41 | 2 |
| [field](components/field.md) | 18 | 20 | 9 | 10 | 4 | 0 |
| [fieldset](components/fieldset.md) | 5 | 10 | 4 | 6 | 18 | 0 |
| [form](components/form.md) | 17 | 17 | 12 | 12 | 4 | 0 |
| [frame](components/frame.md) | 8 | 12 | 4 | 5 | 23 | 0 |
| [gauge-ring](components/gauge-ring.md) | — | 14 | — | 2 | — | 2 |
| [gauge-stack](components/gauge-stack.md) | — | 7 | — | 3 | — | 0 |
| [gauge](components/gauge.md) | 10 | 24 | 10 | 8 | 39 | 3 |
| [grid](components/grid.md) | 4 | 15 | 4 | 3 | 15 | 0 |
| [group](components/group.md) | 13 | 17 | 12 | 10 | 52 | 2 |
| [icon-frame](components/icon-frame.md) | 9 | 12 | 9 | 3 | 28 | 1 |
| [input-group](components/input-group.md) | 18 | 25 | 10 | 10 | 48 | 1 |
| [input](components/input.md) | 10 | 10 | 2 | 2 | 8 | 0 |
| [kbd](components/kbd.md) | 10 | 10 | 5 | 5 | 29 | 1 |
| [label](components/label.md) | 9 | 10 | 9 | 6 | 35 | 0 |
| [menu](components/menu.md) | 26 | 61 | 21 | 27 | 72 | 1 |
| [meter](components/meter.md) | 10 | 14 | 9 | 10 | 34 | 1 |
| [number-field](components/number-field.md) | 19 | 37 | 18 | 25 | 74 | 1 |
| [otp-field](components/otp-field.md) | 28 | 33 | 21 | 22 | 78 | 0 |
| [pagination](components/pagination.md) | 10 | 20 | 7 | 9 | 36 | 0 |
| [popover](components/popover.md) | 13 | 31 | 11 | 17 | 38 | 0 |
| [preview-card](components/preview-card.md) | 13 | 22 | 9 | 12 | 33 | 0 |
| [progress](components/progress.md) | 12 | 19 | 9 | 12 | 35 | 1 |
| [property-meta](components/property-meta.md) | — | 13 | — | 1 | — | 1 |
| [radio-group](components/radio-group.md) | 14 | 32 | 12 | 23 | 50 | 0 |
| [scroll-area](components/scroll-area.md) | 13 | 24 | 12 | 15 | 47 | 1 |
| [segmented-control](components/segmented-control.md) | 23 | 25 | 14 | 16 | 76 | 0 |
| [select-button](components/select-button.md) | — | 8 | — | 3 | — | 1 |
| [select](components/select.md) | 30 | 36 | 18 | 17 | 81 | 1 |
| [separator](components/separator.md) | 5 | 8 | 4 | 3 | 18 | 0 |
| [sheet](components/sheet.md) | 36 | 41 | 24 | 26 | 99 | 0 |
| [sidebar](components/sidebar.md) | — | 48 | — | 18 | — | 0 |
| [skeleton](components/skeleton.md) | 9 | 10 | 6 | 3 | 23 | 0 |
| [slider](components/slider.md) | 18 | 28 | 13 | 18 | 65 | 3 |
| [spinner](components/spinner.md) | 13 | 13 | 7 | 6 | 38 | 1 |
| [stack](components/stack.md) | 7 | 24 | 7 | 8 | 24 | 0 |
| [switch](components/switch.md) | 14 | 31 | 9 | 19 | 45 | 1 |
| [table](components/table.md) | 9 | 18 | 8 | 8 | 35 | 0 |
| [tabs](components/tabs.md) | 20 | 33 | 17 | 23 | 70 | 1 |
| [text](components/text.md) | 10 | 44 | 10 | 4 | 46 | 0 |
| [textarea](components/textarea.md) | 19 | 27 | 15 | 17 | 63 | 0 |
| [toast](components/toast.md) | 26 | 32 | 10 | 16 | 54 | 2 |
| [toggle-group](components/toggle-group.md) | 30 | 36 | 18 | 25 | 83 | 0 |
| [toggle](components/toggle.md) | 18 | 17 | 10 | 9 | 59 | 1 |
| [toolbar](components/toolbar.md) | 26 | 34 | 24 | 25 | 84 | 0 |
| [tooltip](components/tooltip.md) | 16 | 30 | 15 | 17 | 47 | 0 |

## What is no longer asserted

The skill forbids asserting a class, a color or a computed style. These checks were removed, and only a story shows the look now:

- `Accordion`: the turn of the chevron and the border of the last item.
- `Gauge`, `IconFrame`, `Spinner`, `Skeleton`, `Text`: the color of each variant.
- `Dialog`, `Sheet`, `Drawer`, `ScrollArea`: the scroll fade; in `Sheet` and `Drawer`, the corner radius.
- `ScrollArea`: `overscrollContain`.
- `ToggleGroup`: the variant of the group winning over the one of an item.
- `Label`, `IconFrame`: `className` winning over the default.

## Issues

| Issue | What this work did |
| --- | --- |
| #910 | Solved: the two Toolbar plays asserted behavior that #341 had changed. |
| #914 | Solved: no React key warning in the Table and Frame stories. |
| #901 | Done for the config file and the primitives; patterns, blocks and templates are still in CSF 3. |
| #902 | Done for the primitives. |
| #900 | Not done: it adds a dependency. |
| #929 to #934 | Opened: five bugs and one list of API choices found in the components. |
| #935 | Opened: the typecheck of the Storybook app runs out of memory with the default limit of Node. |
| tc96-claude#27 | Opened: the cases the skill does not cover. |
