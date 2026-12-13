# Record group pattern

A controlled, collapsible group of rows for record surfaces: `RecordGroup` (the shell: a titled `section` with a `count`, the three standard header actions `viewAll`, `filter` and `add`, an extra `actions` slot, the `loading`, `empty` and `error` states and a `footer`), `RecordGroupRow` (a label, an optional leading icon and a value), `RecordGroupItem` (an icon, a title and a trailing control), `RecordGroupLink` (a row that is a link to another record or a document), `RecordGroupSubgroup` (a collapsible subitem inside a group), `RecordGroupMetrics` and `RecordGroupMetric` (a grid of indicator tiles) `RecordGroupAction` (an icon button for the `actions` slot), `RecordGroupFilter` (the filter and sort popover, built from the `ViewSettings` parts), `RecordGroupDivider` (a line between the children of a group), `RecordStatusBadge` (the status badge every row uses) and `RecordGroupView`, which builds a whole group from a schema made with `defineRecordGroup` and a value (decided by the owner on 2026-12-06, after the view settings schema). The consumer passes the rows, the copy, the link targets and the collapse state when it wants to control it. The pattern never fetches, navigates, edits a value or ships CSS; its only state is the uncontrolled collapse.

## Map

| Folder | Holds |
| --- | --- |
| `composition/record-group/` | `RecordGroup` on the COSS `Collapsible` and its barrel |
| `composition/record-group-row/` | `RecordGroupRow` and its barrel |
| `composition/record-group-action/` | `RecordGroupAction` on the COSS `Button` and its barrel |
| `composition/record-group-item/` | `RecordGroupItem` and its barrel |
| `composition/record-group-link/` | `RecordGroupLink` on Base UI `useRender` and its barrel |
| `composition/record-group-metrics/` | `RecordGroupMetrics`, the tile grid, and its barrel |
| `composition/record-group-metric/` | `RecordGroupMetric` on the COSS `Card` and the ui `Gauge` and its barrel |
| `composition/record-group-subgroup/` | `RecordGroupSubgroup` on the COSS `Collapsible` and its barrel |
| `composition/record-group-filter/` | `RecordGroupFilter` on the COSS `Menu` and `Button`, and its barrel |
| `composition/record-group-divider/` | `RecordGroupDivider` on the COSS `Separator` and its barrel |
| `composition/record-status-badge/` | `RecordStatusBadge` on the COSS `Badge` and its barrel |
| `composition/record-group-view/` | `RecordGroupView`, the schema renderer over the parts above, and its barrel |
| `components/` | internal parts: `record-group-actions.tsx` (the header actions wrapper in the fixed order), `record-group-add.tsx` (the `+`, or a menu of types with `items`), `record-group-item-actions.tsx` (the trailing button or menu of a list item) and `record-group-time-slot.tsx` (the day and time picker of a `schedule` field) |
| `store/` | `record-group-loading.ts`: the context through which `RecordGroup` hands its `loading` to every `RecordGroupRow` inside it; internal |
| `lib/` | `variants.ts`: the group class helper (`cn`), the panel overflow (`recordGroupPanelClassName`), the `cva` variants of the content, of the row, label and value and of the metrics grid; `metric-progress.ts`: the progress clamp; `record-group-schema.ts`: the React-free schema contract (`defineRecordGroup`, the value types, `countRecordGroupValue`) with its bun test; `view.ts`: the default English texts of `RecordGroupView`, the tone colors and the icon name resolution; `schedule.ts`: the `schedule` field value converters, with their bun test |
| `core.ts` | React-free surface: the prop types, the schema contract re-exported from `lib/record-group-schema.ts` and `countActiveRecordGroupFilters` (the number of selected filter values, read by the filter trigger, the checklist and the blocks' shell helper); not reached from the barrel except as types |

Import direction: `composition/` → `components/`, `store/`, `lib/`, `core.ts`; `components/` → `composition/record-group-action/`, `composition/record-group-filter/`, `lib/`, `core.ts`. `RecordGroupLink` imports `@base-ui/react/use-render` and `merge-props` directly, as `KanbanCard` does, and `core.ts` takes its props type from there. Outgoing: `@tc96/primitives/card` for the card and the metric tile, `@tc96/primitives/meter` for the metric progress. Outgoing, by file path into `properties`: `shared/property-catalog.ts` (`PropertyIcon`), imported by `core.ts` as a type, and `composition/record-property-value/record-property-value.tsx`, `display/date/date-property.tsx`, `display/text/text-property.tsx`, `display/schedule/schedule-time-section.tsx`, `display/schedule/schedule-value.ts`, `shared/property-calendar-popover.tsx`, `shared/property-surface.tsx`, `shared/property-labels.ts`, `lib/record-properties-schema.ts` and `display/person/person-option-content.tsx`, which `RecordGroupView` renders and types a field value with. It does not use the `record-properties` pattern. Outgoing, by file path into `view-settings`: `components/view-settings-filter-section.tsx` and `components/view-settings-submenu.tsx`, rendered by `RecordGroupFilter` and typed in `core.ts`. The registry ships those files with the `record-group` item.

## Dependents

- `packages/patterns/src/index.ts` re-exports `record-group/index`.
- `packages/registry/src/manifest.ts` (`patternSources`) and `scripts/test-patterns.ts` list the folder `record-group` for the registry item `record-group`. Renaming the folder breaks the registry and the pattern test run.
- `packages/registry/src/manifest.test.ts` asserts the built item ships `parttens/src/properties/shared/property-catalog.ts`.
- `checklist/components/checklist-group.tsx` imports `composition/record-group/record-group.tsx`, `composition/record-group-action/record-group-action.tsx` and `composition/record-group-filter/record-group-filter.tsx` by file path, and `checklist/types/index.ts` and `checklist/lib/filter.ts` import the `RecordGroupFilterProps` type from `core.ts`, (the `trigger` and `complete` variants of `Checklist`); moving or renaming either breaks the checklist.
- The blocks `RecordGroup1` (fields), `RecordGroup2` (list) and `RecordGroup3` (metrics) in `packages/ui/src/blocks/application/record-group/record-group-{1,2,3}/` import `composition/record-group-view/record-group-view` by file path and the schema types from `core.ts`; their schemas, one `<category>-schema-ui.ts` per category, sit in `packages/ui/src/blocks/application/shared/record-group/`, which the record preview blocks import too.
- `record-preview/components/record-preview-sections.tsx` imports `composition/record-group-view/record-group-view` by file path and renders one `RecordGroupView` per `group` section of a `RecordPreviewView`; `record-preview/core.ts` and `lib/record-preview-schema.ts` import the view props and the schema types from `core.ts` and `lib/record-group-schema.ts`.
- `checklist/lib/filter.ts` imports `countActiveRecordGroupFilters` from `core.ts`.
- `collection/components/collection-kanban-sub-records.tsx` imports `composition/record-group-row/record-group-row.tsx` by file path for the property rows of the create sub-record dialog.
- `record-properties/composition/record-properties/record-properties.tsx` imports `composition/record-group-row/record-group-row` by file path, makes each row a subgrid and overrides the `start` label width through `[data-slot=record-group-row-label]`; renaming that slot breaks its label column.
- `checklist/lib/variants.ts` reads two CSS variables that the content wrapper sets, in `plain`: `--record-group-hover-offset` (`checklistItemVariants`) and `--record-group-row-height` (`checklistRowVariants`, `md`). They are strings in classes, not imports, so renaming either here breaks the checklist without a type error.

## Invariants

Collapse:

- Controlled when `open` is passed, otherwise uncontrolled from `defaultOpen`. `onOpenChange` runs in both modes; in controlled mode the group does not change until `open` does.
- `collapsible={false}` drops the `Collapsible`, as in `RecordGroupSubgroup`: the root is a plain `section` named by the `h2`, the `h2` holds the title with no button and no chevron, the body and `footer` are always rendered, and `open`, `defaultOpen` and `onOpenChange` are ignored. It is for a group that must stay visible, such as the body of a `RecordDialog`.
- `title` is optional. Without it there is no `h2`, no trigger and no `aria-labelledby`, so the `section` is not a named region and the user cannot fold it; the header renders only when `actions` is passed. Pair it with `collapsible={false}` when another element already names the content, as the accordion trigger does in `LegalRecordDialog` (`Blocks/Application/Record Dialog/Legal`).
- With `empty` the group starts closed whatever `defaultOpen` says. Only the `empty` flip from `true` to `false` opens it, tracked while rendering; a manual collapse after the flip survives re-renders. The flip does not call `onOpenChange`, a flip back to `true` leaves the state alone, and `empty` never overrides a controlled `open`.
- `empty` also drops the vertical padding of the content and leaves its text at the start, set by the owner on 2026-10-18 (before, it centered the content with `py-6`); the footer, when the user opens an empty group, renders below it.

Shell:

- The pattern is the shell of every record group: `count`, `error`, `emptyLabel`, `loading` and the three header actions live here, so a block or a consumer passes data and callbacks and never rebuilds them (decided by the owner on 2026-11-29).
- `count` sits after the title inside the trigger (or the `h2` when not collapsible), muted and `tabular-nums` like the subgroup count, so the region is named `Notas 3`; it hides while `loading`.
- `error` renders a `p` with `role="alert"` (`data-slot="record-group-error"`) at the top of the body and wins over `empty`: the group is not empty for the collapse rule, `data-empty` drops and `emptyLabel` does not render.
- `emptyLabel` renders as muted text (`data-slot="record-group-empty"`) while `empty`, not `loading` and no `error`; children still render after it.
- The header actions keep one order (decided by the owner on 2026-11-29): `actions` (a block's own command), then `viewAll` (a ghost `xs` button, `data-slot="record-group-view-all"`), then `filter` (`RecordGroupFilter`), then `add`. Each renders only with its prop. `add` is a `RecordGroupAction` (`PlusIcon` unless `icon`) calling `onClick`; with `items` it is a `Menu` named by `label` that lists the types and reports the id through `onSelect`, the same popover as the filter, and an empty `items` renders nothing.

Footer and actions:

- The footer lives inside `CollapsiblePanel`: it hides with the body, and a closed panel is unmounted, so the footer is not focusable and not in the accessibility tree. Use `actions` for controls that must stay visible when the group is closed.
- Unmounting waits for the 200ms height transition, and Base UI leaves the panel focusable until then (measured in Chromium: the panel is mounted with `data-closed` and a running animation, and a footer button takes focus). The panel therefore gets `inert` as soon as the group is not open; the root `Behavior` story checks focus and `inert` during the transition and the unmount after it.
- `loading` (decided by the owner on 2026-11-28: the loading feedback of a record belongs to the group, not to the preview) keeps `children`, sets `aria-busy` on the `section`, adds a visually hidden `output` with `aria-busy` named by `loadingLabel` (`data-slot="record-group-loading"`) and hides `footer`; the title and `actions` stay. What loads is the property, not the label (set by the owner on 2026-11-29): every `RecordGroupRow` inside the group reads `loading` from `store/` and swaps its value for a skeleton, with `aria-busy` on the `dd` and `data-loading` on the `dl`, while its label and `leading` stay. A row's own `loading` wins over the group's, so `loading={false}` keeps a value that is already known and `loading` alone loads one property in a ready group. Items, links and other children render as passed. A group with no children while `loading` has no label to keep, so it shows three placeholder rows of a label and a value skeleton (`data-slot="record-group-loading-row"`). `RecordPreviewFrame` (`patterns/record-preview`) imports `composition/record-group/record-group` by file path and renders one while its lookup loads.
- `actions` sits outside the trigger, so it is never part of the title's accessible name and stays visible when closed. `actions` and `footer` render only when passed.
- `actionsAlign="between"` (the default) spreads `actions` to the end of the header; `start` places them 8px after the title, for a command that belongs to the title, such as a ghost button. Either way the title still wraps and `actions` never shrinks.
- The chevron always sits right after the title, inside the trigger, not at the header edge, so `actions` keep their place in both `actionsAlign` values; the `chevron` prop and its `start` position were removed by the owner on 2026-12-06. In `RecordGroupSubgroup` it sits at the end of the full-width trigger.

Schema:

- The schema is data only (no component, no function): `defineRecordGroup` takes `display` (`fields`, `list` or `metrics`), the `title`, the shell texts in `labels`, the add types, the filters and the sort options, and throws on an empty or repeated field, metric, filter or add id and on a repeated option.
- `fields` renders one `RecordGroupRow` per field whose value is not `undefined` (every field while `loading`), with the property display of its `kind` through `RecordPropertyValue` (`select`, `person`, `people`, `tags`, `text`), a `DateProperty` (`date`, rendered here so it takes `calendarLocale`), a `RecordStatusBadge` followed by its muted text (`badge`; the badge leads in every field row, owner 2026-12-06, while a `list` item keeps the text before the badge), a read-only `TextProperty` with the instant in `dateTimeNumeric` (`dateTime`, "22/11/2026, 22:34"), or `RecordGroupTimeSlot` (`schedule`, "30 de nov. · 00:00 – 01:00"; owner, 2026-12-06); a `tags` field with `countLabel` (`{ one, other }`, `{count}` replaced) sets the text of its `count` display, as the Agenda "4 lembretes"; `align` goes to every row (`between` stays, used by the finance schema). Without `onValueChange`, or with the field's `readOnly`, the value is read-only.
- A `list` item has four parts, set by the owner on 2026-12-06: an icon (`IconFrame` `xs`, tinted by `tone`), a title, a muted text and a badge. With `href` it is a `RecordGroupLink` through `renderLink`, with `onItemOpen` a `RecordGroupLink` rendered as a `button`, otherwise a `RecordGroupItem`.
- A `schedule` value is plain data, `{ day: 'YYYY-MM-DD', allDay?, startTime?, endTime? }`, converted to and from the `ScheduleValue` of `properties` by `lib/schedule.ts`. It holds the day and the times only, so it is not edited by `ScheduleProperty`, whose repeat and reminder sections would stay disabled: `RecordGroupTimeSlot` opens the `properties` calendar popover with the calendar and the schedule time section (start, end, all day) and nothing else (owner, 2026-12-06). A group shows repeat and reminders as fields of their own (the Agenda schema of `RecordGroup1`).
- Item actions (owner, 2026-12-06) are data: the `list` schema declares `actions` (id, label, icon, `destructive`), an item narrows them with its own `actions` ids, and they render only with `onItemAction`. One action with an icon is an icon button named `<action>: <title>`; otherwise a three-dots menu named `<itemActions>: <title>`, destructive entries after a separator (`components/record-group-item-actions.tsx`). A button never sits inside a link, so an item with actions is a `RecordGroupItem` (`relative`, `interactive` when it opens) whose title is the link or button, stretched over the row by an `after:` overlay; the action trigger is `relative` to stay above it.
- `metrics` renders one `RecordGroupMetric` per metric with a value, in `columns` (2 by default).
- The count is the number of list items (shown by default for `list` only), the group is `empty` when nothing has a value, and the empty text becomes `labels.noMatches` while a filter is selected. View all, add and the filter render only with their handlers or schema entries. Icon names resolve through `propertyIcons` and the `icons` prop; a name without a match renders no icon.

Items:

- `RecordGroupItem` is the list row: the title is the subject, in ink, and truncates first; the trailing slot takes a read-only property, an editable property or an input and holds at most half the row. It is a `div`, never a link, because a link cannot contain a control; when the whole row opens another record, use `RecordGroupLink`.
- The item never knows its control: the control carries its own accessible name (`ariaLabel`, `aria-label`), as `SettingsRow` does.
- `interactive` (decided by the owner on 2026-11-19) is for an item whose title is a link or a button: the row takes the hover of `RecordGroupLink` (`hover:bg-accent`, the same 8px inline offset through `recordGroupLinkOffsetClassName`) and `data-interactive="true"`, while the action stays on the title control and a trailing control keeps its own. The row is still a `div`.
- The trailing slot of a layout row holds, in this order, the meta text (a date, an amount, a duration), a `RecordStatusBadge` and the three-dots menu, within half the row.
- `leading` of `RecordGroupItem` and `RecordGroupLink` sizes only a direct `svg` child (`[&>svg]:size-4`), so a `Checkbox` or an `IconFrame` in `leading` keeps its own icon size.

Links:

- The whole row is the link: `RecordGroupLink` renders an `a` by default and the consumer's element (a router link, a `button`) through `render`, so the pattern never knows the router. Its accessible name is the name followed by `meta`. It sets `text-start`, so a `button` rendered through `render` keeps the name at the start instead of the button's centered default.
- `meta` is plain text on the right (status, role, or type and date); the pattern gives it no tone. The name truncates first; `meta` takes at most half the row and truncates past it.

Subgroups:

- `RecordGroupSubgroup` is a `div` with an `h3` that wraps the trigger, not a `region`: a group lists many subitems, and one landmark each would flood the landmark list. The `h3` assumes the parent `RecordGroup` `h2`.
- It starts closed (`defaultOpen` `false`, the opposite of `RecordGroup`): a subgroup exists to fold detail. `open` and `onOpenChange` pass straight to the `Collapsible`; there is no `empty`.
- `count` sits right after the title in the trigger, `gap-1` away (the trigger gap), muted and `tabular-nums` (set by the owner on 2026-11-19); `meta` stays at the end of the trigger for a status or a date.
- `meta` sits inside the trigger, so a status badge and a date are read with the title.
- The chevron sits after `count` and `meta`, at the end of the trigger; `meta` and the chevron share one trailing span, so the chevron stays next to `meta` instead of splitting the free space with it.
- `collapsible={false}` drops the `Collapsible`: the `h3` holds the title, `count` and `meta` with no button and no chevron, the content is always rendered, and `open`, `defaultOpen` and `onOpenChange` are ignored. It is for a child of a grouped group (`RecordGroupDivider` between subgroups) that must stay visible.
- The panel is `overflow-hidden` for the height transition, so it takes `-mx` and `px` of `--record-group-hover-offset` (`recordGroupSubgroupPanelClassName`): a `RecordGroupLink` or an `interactive` item inside keeps its 8px hover offset unclipped, as in the group panel.
- It has no catalog story: the owner removed `Subgroups` from the catalog on 2026-10-15, and no `RecordGroup` block uses it. Its coverage is the hidden `Subgroup …` plays of `Patterns/RecordGroup`, which run axe and assert the chevron at the end of the trigger and the content of a non-collapsible subgroup starting under its title.

Metrics:

- `RecordGroupMetric` is its own `dl`, like `RecordGroupRow`, wrapping the `Card`: the `Card` is the `div` that groups the `dt` and the `dd`s, so it keeps `data-slot="card"` and the consumer's card radius. The icon sits in the `dt`, `aria-hidden`.
- The pattern never formats or computes a number: `value` and `target` are nodes, and `progress` is a ratio the consumer computes (leads over planned leads). The pattern only clamps it to 0..1, a non-finite ratio to 0, and passes it to the `Meter` as a percent, named by the label through `aria-labelledby`.
- `target` is muted text after the value (the planned amount or a unit); the pattern adds no separator, so the copy carries it (`de 120 planejados`).

Markup:

- When a `RecordGroupRow` has `leading`, its value cell hides every `[data-slot=property-icon]` (the `leading` axis of `recordGroupRowValueVariants`), so the icon sits on the label and not on the value too. A control's own icon in a popup or dropdown is outside the cell and stays. The selector is the `properties` data contract; the group imports nothing from `properties` at runtime.
- A `RecordGroupRow` aligns to the start (`items-start`) and keeps the label text on the baseline of the value's first line. The `dt` and the `dd` take the row height as a minimum and center their content, so a one-line value sits as a centered row did. The `dd` also pads its block axis by half of the row height minus 1.625rem (a 1.5rem property surface plus the 1px inset of the tags wrapper), which a one-line value absorbs inside the minimum, so a value that wraps (tags past the row width) starts its first line on the label's line instead of at the top of the row or centered on the whole value. CSS `items-baseline` was tried and dropped: a property that starts with an icon or an avatar (`SelectProperty` with an option icon, `PersonProperty`) has no text baseline, so the row aligned the label to the icon's bottom edge. Asked by the owner on 2026-11-28 while validating `Blocks/Application/Record Preview/RecordPreview1`.
- Each `RecordGroupRow` is its own `dl` wrapping a `dt` (label) and a `dd` (value), so a screen reader associates them. A `dd` hosts a `properties` editor and the editor keeps its own `ariaLabel` as name.
- The body (`record-group-content`) is a `div`, empty or not, because it also holds links, items, subgroups and a `Checklist`, which a `dl` does not accept. A row is valid anywhere: in the body, in a subgroup or in a preview.
- The root is a `section` made by the COSS `Collapsible` through `render`; `aria-labelledby` points at the `h2` that wraps the trigger, so the region is named by the title.
- Editability belongs to the value: a `properties` component in a row is read-only or editable through its own props, and `RecordGroupRow` stays presentation.
- `RecordGroupAction` has no tooltip: `label` is its only accessible name and the icon is `aria-hidden`.
- In the layout stories every add action uses `PlusIcon` (set by the owner on 2026-11-19), whether it is a `RecordGroupAction` or a `+` that opens a menu of types; `label` says what it adds.

Divider:

- `RecordGroupDivider` splits a group into children (decided by the owner on 2026-11-19): a group whose children are `RecordGroupSubgroup`s puts one divider between each pair. It is the COSS `Separator`, horizontal, `my-1` on top of the row gap, in the theme `border` color, and not focusable. The children carry no actions: the only trigger stays in the parent header, a `+` whose menu lists the types the group can add.

Filter:

- `RecordGroupFilter` is the default filter of every group (decided by the owner on 2026-11-19): an icon button for the header, named by `label`, that opens a COSS `Menu` named by `label` too. On 2026-11-29 the owner moved it onto the `ViewSettings` popover of the collection toolbar, so a record group filters like a collection: `ViewSettingsFilterSection` (section `filterLabel`, one submenu per entry of `filters`, each with its `allLabel` item checked while the field selects nothing), then, after a separator, a `ViewSettingsSubmenu` for the sort that shows the current option after `sortLabel`, then Clear filters (`clearLabel`) after a separator. Each part renders only with its props; Clear filters needs `filters` and `clearLabel`.
- `filterValues` maps a field id to its selected values, and an empty or missing list means the field does not narrow (the `ViewSettings` rule; before 2026-11-29 the old API held the checked values and started with all of them). The trigger counts the selected values (`countActiveRecordGroupFilters`): above zero it becomes a `sm` ghost button with the count after the icon, `data-active="true"`, and is named `label (count)`, as `ViewSettings` formats its trigger. Clear filters calls `onFilterValuesChange({})`, keeps the menu open and is disabled while nothing is selected.
- It is controlled and applies nothing: the consumer filters and sorts the rows it passes, and passes `empty` when none is left. No default copy: every label is a prop.

Status:

- `RecordStatusBadge` is the single source of a status in a row (decided by the owner on 2026-11-19): one size (the COSS `Badge` default), `children` as the text and an optional `color`, any CSS color, usually a theme token such as `var(--success-foreground)`. With `color` the background is the color at 8% and the text is the color mixed 90% with `--foreground`, so a `--warning-foreground` status reaches 4.5:1 on the tint; without it the badge is the neutral `secondary`. The consumer maps each status to a color and passes the same color to the row `IconFrame`.
- No default copy: every label is a prop.

## Styling

The pattern sets these attributes and styles none of them through a variant:

| Attribute | Where |
| --- | --- |
| `data-slot="record-group"`, `data-variant="plain\|card\|inset"`, `data-empty="true"` | the `section`; `data-variant` always, `data-empty` only when `empty` |
| `data-slot="card"` | the COSS `Card`: in `card` the only child of the `section`, wrapping header and panel; in `inset` the wrapper of `record-group-content` only; none in `plain` |
| `data-slot="record-group-header"`, `record-group-actions`, `record-group-content`, `record-group-footer` | the header, the actions wrapper, the body (a `div`) and the footer wrapper |
| `data-actions-align="between\|start"` | the header, always |
| `data-slot="record-group-row"`, `data-align="start\|between"` | every row, a `dl` |
| `data-slot="record-group-row-label"`, `record-group-row-value` | the `dt` and the `dd` of a row |
| `data-loading="true"` | a row whose value is loading, from its own `loading` or the group's |
| `data-slot="record-group-loading"`, `record-group-loading-row` | the hidden status of a loading group and the placeholder rows of a loading group with no children |
| `data-slot="record-group-item"`, `record-group-item-title`, `record-group-item-trailing` | the list row, its title and the trailing control wrapper |
| `data-interactive="true"` | an `interactive` `RecordGroupItem`; not styled |
| `data-slot="record-group-link"`, `record-group-link-name`, `record-group-link-meta` | the link row and its two text cells |
| `data-slot="record-group-metrics"`, `record-group-metric`, `record-group-metric-value`, `record-group-metric-target`, `record-group-metric-progress` | the grid, the tile `dl`, the value `dd`, the target inside it and the meter `dd` |
| `data-slot="record-group-filter"`, `record-group-filter-trigger`, `data-active="true"` | the `MenuPopup` of `RecordGroupFilter` (replacing `menu-popup`), its trigger, and the trigger while a filter is selected; the plays select them |
| `data-slot="record-group-count"`, `record-group-error`, `record-group-empty`, `record-group-view-all`, `record-group-add` | the count after the title, the error alert, the empty text, the View all button and the `MenuPopup` of the add menu |
| `data-record-group-divider` | the `Separator` of `RecordGroupDivider`, which keeps `data-slot="separator"`; not styled |
| `data-color="custom\|neutral"` | the `Badge` of `RecordStatusBadge`, `custom` when `color` is passed; the `Badge` keeps `data-slot="badge"` |
| `data-slot="record-group-subgroup"`, `record-group-subgroup-count`, `record-group-subgroup-meta`, `record-group-subgroup-content` | the subgroup, the meta inside its trigger and its rows wrapper |

- Alignment, the header `actionsAlign` and emptiness reach the classes through the `cva` variants, and the group variant through `cn` in `recordGroupClassName` (`gap-1` for `inset`) and in `recordGroupHeaderClassName` (`px-1` for `inset` only, so `plain` and `card` share the base header); the frame is `Card`, and `recordGroupContentVariants` keeps only the `empty` axis; no class is keyed on `data-align`, `data-actions-align`, `data-empty` or `data-variant`.
- The title is never truncated: it wraps inside the header, so a long title never pushes `actions` out, and the region and the trigger keep it as their name.
- The row label is capped at one Tailwind scale step: fixed in `start`, a maximum in `between`, and it truncates past it. `start` is `w-28` (112px), set by the owner on 2026-10-14: it fits labels up to about 15 characters without `leading`, and longer ones truncate (issue #129 had asked for 20, which needed `w-36`); `leading` sits inside the column and takes 24px of it (icon and gap). `Row Start Labels Share One Column` in `Patterns/RecordGroup/Behavior` assert that every short label is whole, so their fixture labels stay within 112px (88px with `leading`), and the other property-row blocks keep labels of that length; the same Behavior story also asserts the truncation of a long one (issue #176).
- `between` rows are a two-track grid: the label track takes what the value leaves and truncates first, but keeps a floor so a long value never crushes it onto the leading icon; past the floor the value shrinks inside its cell, and the row never overflows horizontally.
- `start` fixes the label column in `recordGroupRowLabelVariants`, so every row shares one width whatever its label length.
- `RecordGroupSubgroup` aligns its title with the row labels (the row padding variable); its content carries no indent, so a row label inside it starts under the title, in every variant.
- `RecordGroup` wraps `Card`, it does not become it: the `section` keeps `data-slot="record-group"` and the card keeps `data-slot="card"`. `className` styles the `section`, not the visible card, so a per-instance radius goes through `[--card-radius:...]`, which the card inherits when the consumer theme reads it. `lib/variants.ts` carries no `rounded-*` or `border`.
- The `card` and `inset` shells are flat muted panels, set by the owner on 2026-10-15: `recordGroupShellClassName` (`bg-muted/72 p-3 shadow-none before:hidden`) goes on both `Card` uses, so the drop shadow and the `before:` highlight (also a shadow) are gone, and the border and radius stay the `Card`'s. The `card` header carries no `px-1`, since the shell's `p-3` already insets it; the `px-1` of the trigger and of the content wrapper is unchanged and adds to the `p-3`.
- `inset` keeps the header and footer outside the card and frames only the rows wrapper, with the same `px-1 py-1` gutter, `gap-1` and unpadded rows as `card` (the content wrapper classes are one shared constant, set by the owner on 2026-10-15), and no divider between rows.
- `RecordGroupRow`, `RecordGroupItem`, `RecordGroupLink` and the `RecordGroupSubgroup` trigger share one row box and the half-row cap of the trailing part, so they line up in one group. The box is three CSS variables set by the content wrapper, read through `recordGroupRowHeightClassName`, `recordGroupRowPaddingClassName` and `recordGroupRowGapClassName` (also the gap of the subgroup content): every variant sets the 4px gap (`gap-1`, set by the owner on 2026-11-19; `inset` and `card` had `gap-0.5` and `plain` none), `inset` and `card` set 32px with no row padding (the shell's `p-3` insets the rows; 36px until the owner lowered it on 2026-10-18), and `plain` sets the 32px height too, so a `Checklist` `plain` row, whose own fallback is 36px, follows the group (set by the owner on 2026-10-15); the fallbacks are 32px, no padding and no gap. No variant defines `--record-group-row-padding` any more, so `RecordGroupRow`, `RecordGroupItem`, `RecordGroupLink` and the subgroup trigger, which all read it, use its `0px` fallback. A row outside any group, such as in a `RecordPreview` body, therefore matches `plain`.
- `plain` has no horizontal gutter at all: the header, the trigger, the content wrapper and the rows carry no `px`, so the titles and the row labels share the group's left edge. `inset` keeps `px-1` on the header, the trigger and the content wrapper, and `card` on the trigger and the content wrapper.
- The hover of `RecordGroupLink` and of the `Checklist` `plain` rows is offset by 8px on the inline axis, set by the owner on 2026-10-15: `recordGroupLinkOffsetClassName` gives the link `-mx-2` and adds the same 8px to its padding, both from `--record-group-hover-offset`, which the content wrapper sets in every variant; the fallback is `0px`, so a link outside a group has no offset. The icon and the name keep the group's left edge. The COSS `CollapsiblePanel` is `overflow-hidden`; `recordGroupPanelClassName` replaces that with `overflow-x-visible overflow-y-clip` in every variant (set by the owner on 2026-11-23), so the height transition still clips vertically while content may paint past the inline edges: the `Checklist` drag handle sits 36px outside its row, on the left, and stays visible. `overflow: clip` on one axis keeps `visible` on the other (with `hidden` it would compute to `auto`), so the panel never becomes a scroll container. It also gets `-mx-2 px-2` in `plain` and `card`, from when the panel clipped the offset hover; its content box does not move. `inset` needs no panel class: its offset stays inside the shell's padding, which is inside the panel. The offset and the panel class are the same 8px and change together. `Checklist` `plain` reads the same variable on its `li` (`-mx-[var(--record-group-hover-offset,0px)]`), keeping its own `px-2` on the row, so its checkbox lines up with the icon of a `RecordGroupItem`; its drag handle is absolute, outside the row, and adds no indent. Outside a group the variable is unset and the margin is 0.
- The metric tile is the `Card` with `recordGroupMetricShellClassName` (`h-full gap-2 border-0 p-3 shadow-none before:hidden`), no color and no border, set by the owner on 2026-10-20, so it needs no override exception (`border-0` is neutral); the tile reads only by the `bg-card` fill; `h-full` evens the tiles of a grid row. The grid has no padding, and a content wrapper that holds it drops its own (`has-[[data-slot=record-group-metrics]]:p-0` in `recordGroupContentVariants`), set by the owner on 2026-10-20, so the tiles sit on the shell's `p-3` in `card` and `inset` and on the group's edge in `plain`; rows in the same group lose the `px-1` too. The `Meter` keeps its COSS track and indicator classes.
- The trailing wrapper of `RecordGroupItem` has `gap-1`, set by the owner on 2026-11-19, so a label next to a menu button keeps 4px between them; a single control is unaffected.
- The footer wrapper has `py-2` and no inline padding or margin, set by the owner on 2026-11-19: it is as wide as the header and the body in every variant, and the footer content starts at the group edge.
- The chevron rotates from the trigger's own `data-panel-open` (`group-data-panel-open/trigger:`), set by Base UI.
- `scripts/override-exceptions.json` has one entry here: `Card` with `bg-muted/72` in `record-group.tsx`. `shadow-none` and `before:hidden` are neutral and `p-3` is not an override rule. The trigger is an unstyled Base UI part and `Button` and `CollapsiblePanel` get no color, radius or border class.

## Verify

```bash
bunx biome check packages/patterns/src/record-group
bun run typecheck && bun run boundaries:check && bun run overrides:check && bun run public-api:check
bun test packages/patterns/src/record-group packages/registry
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/record-group
```

The stories are in `apps/storybook/src/patterns/record-group/record-group.stories.tsx` (`Patterns/RecordGroup`, with the generated `Doc` page) and run axe with `test: 'error'`. The page shows the structure of the pattern, not use cases (decided by the owner on 2026-12-06, which removed the domain arrangements, `InsideRecordPreview` and `BetweenPropertyRows`): `Default` is the Playground (`ComposedRecordGroup` in `record-group-layouts.tsx` with the controls of `record-group-controls.ts`), `Fields`, `List` and `Metrics` render `RecordGroupView` from `record-group-schema-ui.ts` with `state` (`ready`, `loading`, `empty`, `error`) as their control (`List` adds `itemActions`), and `Variants`, `Empty` and `Loading` follow. The anatomy stories and every behavior story are hidden (`'!dev', '!autodocs'`). `layouts/items.tsx`, `links.tsx`, `metrics.tsx` and `rows.tsx` are support modules of a few behavior plays. Real content lives in the blocks `Blocks/Application/Record Group/RecordGroup1` to `RecordGroup3`, one story per category.

Interface tests are the `play` functions of the hidden stories of `Patterns/RecordGroup`; `lib/record-group-schema.test.ts` is the only bun test. Run them with `cd apps/storybook && bunx vitest run --project=storybook src/patterns/record-group`, then with `--project=storybook-dark`.

## Pointers

- Public API: `index.ts` and the `record-group` entry of `docs/architecture/public-api-exports.json`. Props are in `core.ts`.
- Decisions: `docs/architecture/tc96-ui.md`, section "Estrutura interna dos patterns" (`record-group/`). Proposal: issue #81.
