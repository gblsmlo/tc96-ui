# @tc96/ui

## 0.38.0

### Minor Changes

- 4691d5f: `SettingsFields` takes `errors` (the refusal of a field, in place of its description) and `disabled` (every field or the ones it names). An input field of the schema takes `inputMode` and `unit`, and a select field takes `placeholder`, which lets its value be `null`.

### Patch Changes

- 9b9111d: `PhoneInput`, `PhoneProperty` and the `phone` kind of the record schemas keep every digit of a number typed fast. Two keys with no pause between them could lose a digit and keep the field rendering without end.
- 6655041: Mod+Enter submits a `RecordDialog` while the focus is on a button of its footer. It did nothing there, such as after a click on the button of the next step.

## 0.37.0

### Minor Changes

- 222c504: `RecordDialogForm` takes `onValuesChange`, called with the current values after each change by the user, on any step.
- 8cfdc58: The items of a `RecordGroupView` list take a checkbox (`checked`, `onItemCheckedChange`), an avatar (`person`), a `pending` state and a `section`, with `sections` in the schema. An item action takes `options` and becomes a submenu with one choice, given to `onItemAction` as a third argument; an item of `RecordGroupActionMenu` takes the same `options`, `value` and `disabled`. `RecordGroupView` takes a `footer`.
- ba3ef61: The record schemas take every property kind of a contact and an amount. `defineRecordGroup` accepts `money` (in cents), `number`, `toggle`, `email` and `phone` fields, and `defineRecordDialog` and `defineRecordProperties` accept `email` and `phone`; each `email` or `phone` holds one value, a string or `null`. A `select` with `searchable`, in the schemas and in `SelectProperty`, opens its list with a search field. A group's `text` field with `multiline` shows the whole text under its label, and `RecordDialogForm` takes a `footerStart`. The entry form of `EmailProperty` and `PhoneProperty` no longer submits a form around the field, and hides "Add another" when it takes a single entry.
- d1faf41: The record schemas take custom rows: a `slot` field in `defineRecordGroup` and `slots` in `defineRecordDialog`, with the content in the `slots` prop. A dialog schema takes `sections`, titled groups on one screen. `RecordDialogForm` takes `values`, to fill fields while the person types, and `notice`, over the headline, and is read-only while it saves; `titleAncestor` takes a trail of names. `RecordGroupView` takes a `count`, and its list items an `actionsName` and a `textTitle`. A `RecordPreviewView` group takes `count`, `footer`, `slots` and `onItemCheckedChange`.

### Patch Changes

- be22b40: `formatDateRange` always writes plain spaces around the dash. Node and the browser wrote different ones, so a page with a date range, such as the week of the calendar, failed to hydrate.
- 222c504: `RecordDialogForm` keeps the current step when `defaultValues` change while it is open, such as when picking a contract fills other fields. It went back to the first step.
- ba3ef61: In a `RecordGroupView` list and in the activities of the chat start blocks, the status badge comes before the text, such as a date; the activities draw their icon in a small `IconFrame`.

## 0.36.0

### Minor Changes

- 40fd4f1: `ChatConversation` fades its own content at the edges instead of drawing a gradient of the popover color, so it looks the same on any surface. `ChatMessage` takes `avatarAlign="author"`, which lines the avatar up with the author of an answer that has no bubble.
- **Breaking, in `tc96 add`:** the block `chat-1` is now `chat-conversation-1`. Installed copies do not change. New blocks: `chat-conversation-2`, a conversation with a side panel of the others, and `chat-init-1` to `chat-init-6`, the first screen of a chat.
- 40fd4f1: `RecordGroup` takes `actionsOnHover`, and `RecordGroupItem` takes `trailingOnHover` and `active`: the controls show only while the group or the row is hovered or focused, or while their menu is open, and a touch screen always shows them. `active` marks the row of the current page.
- 40fd4f1: `SidePanel` is a new pattern: a panel beside the content that leaves the content usable. `variant="fixed"` takes a column with a line before the content, and `variant="floating"` hovers over it. With `resize`, the person changes the width by dragging the edge or with the arrows, Home and End. The panel shares `title`, `description`, `footer`, `closeLabel`, `open` and `onOpenChange` with `RecordPreview`.

## 0.35.0

### Minor Changes

- b9c93d7: `Amount` takes a `label`: extra information on the same line, after the number. It wraps below when there is no room. `finance-widget-1` shows its limit there, and `finance-widget-3` and `crm-widget-4` the name of their total.
- 63286c4: `AppShellSidebar` defaults to `variant="inset"`; pass `variant="sidebar"` to keep it flush with the edge of the screen. The sidebar button of `AppShellSearch` takes the background, border and shadow of an input.
- **Breaking, in `tc96 add` since 0.34.0:** the CLI installs only blocks and themes; `ui` components and patterns come from `@tc96/ui`. A block is named by group and number, such as `tasks-2` or `finance-widget-1`. The templates, the page frames and the Stats blocks left the catalog. New blocks: `hero-1`, `hero-2`, `blog-section-1`, `blog-section-2`, `campaigns-2`, project and family finance blocks, and widgets for contacts, deliveries and meetings. New theme: `finple`. `tc96 add <block> --prompt` prints the assembly prompt of a block. Installed copies do not change. See [Block names that changed](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#10-block-names-that-changed).
- 6146d03: **Breaking:** the texts the patterns bring are in English; before, most were in Brazilian Portuguese. `statusLabels`, `propertyLabels` and the other constants of the vocabulary are in English too; the Portuguese ones are in `ptBRVocabularyLabels`. An app in Portuguese passes its texts through `labels`, the text props, `schema` or `definition`. See [Texts in English](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#12-texts-in-english).

  Texts that were fixed can now be replaced: `labels` on `Checklist`, `CalendarView` and the filter menu of `DataGrid`, `checkedLabel` and `uncheckedLabel` in the column meta of `DataGrid`, `getResizeLabel` in the column labels of `DataGrid` and `DataTable`, `paginationLabels` on `DataGrid`, `labels` on `AssistantComposer` and `AssistantSuggestions`, `getRecordMoveLabel` and `mobileColumnLabel` on `KanbanView`, `contentLabels` on `RichTextEditor`, `texts.emptyValue` in the schema of `RecordDialogForm`, and `trendLabels` on `MetricWidget`, `BalanceWidget`, `AssetStatWidget`, `MarketShareWidget`, `ShareBar` and `TaskProgressWidget`.
- da03e4a: New charts: `LineChart`, `AreaChart`, `BarChart`, `ComboChart`, `CategoryBarChart`, `DonutChart`, `Sparkline` and `ChartLegend`, beside `ScatterChart`. They take the app's own rows with accessors, and names and formats come from props.

  `BalanceWidget`, `CashFlowWidget` and `TaskProgressWidget` draw with them, so their charts now receive keyboard focus and the arrow keys read the values. Recharts is no longer a dependency.
- b66e480: A selection action of a `Collection` takes `toggleOf`, the id of the action it undoes: the selection bar draws the two as one button, by the state of the selected records. The title header of a list with sub-records starts over the row title, after the expand toggle, as in the table. `CollectionCompleteToggle` is the button before a record's title that marks it done; it draws nothing on a Kanban card, where the status changes by moving the card. The fields of a sub-row stay under the header columns in a narrow list.
- c9f7133: `Container`, and the `container` of `PageFrame`, take the size `2xl`.
- ea5683f: **Breaking:** dates, numbers and money are written in `en-US` when no `locale` is passed; before, in `pt-BR`. An app in Portuguese passes `locale="pt-BR"`. `Collection` takes its built-in texts from the same `locale`, and the calendar grids follow it when no `calendarLocale` is passed. `RichTextEditor` gains `locale`, for its date blocks. See [Default locale](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#11-default-locale).
- 5fae5c0: **Breaking:** there are three ways to choose a step of a flow, and a step dropped on the canvas now lands.
  - `FlowStepLibrary` shows pieces to drag, in place of a list that looked like navigation, under the header of a record group: the title, the number of pieces, a switch between grid and list (`layout`, `onLayoutChange`) and a filter by group. The hint and its label `hint` are gone; the labels gain `filter`, `filterAll`, `filterClear`, `filterGroup`, `layout`, `layoutGrid` and `layoutList`.
  - `FlowStepPicker` is new: a searchable popup of step types beside the place the step will go.
  - `FlowStepDock` is new: a bar at the side of the canvas with one trigger per group of steps. Drag a step from its group, or click it and then click where it goes.
  - `FlowCanvas` takes the picked step in `placing` and gives it back by `onPlacingChange`; the labels gain `place`, `placeCancel`, `placeCenter` and `placeRepeat`.
  - `FlowCanvas` shows the step under the pointer while it is dragged and an insert point on every connection. `onStepDrop(type, position, connection?)` gets the connection the step lands on, and `position` is now the corner of a step centered on the pointer. `onPaneDoubleClick` is new. The "+" of a connection is always visible.
  - `Flow1`: a click on the library calls `onStepAdd` with `after` and `connection` when a step is selected.
  - `Flow2`: the step library is gone. The "+" of a connection or a leaf, the node actions, Add step in the canvas controls and a double click on the canvas open `FlowStepPicker`; the run card is over the canvas. The page labels gain `picker`, `insertAfter` and `insertFree`.
  - `Flow1` and `Flow2` have no bar any more: the page or the app shell that mounts them draws the name and the actions. `name`, `running`, `onCopyJson`, `onClearResults` and `onRestoreExample` are gone, with their labels. The app opens the assistant with `assistant.open` and `assistant.onOpenChange`. Shortcuts, grid and arrange are in the canvas controls.
  - `Flow3` and `Flow4` are gone, with the items `flow-3` and `flow-4`. A copy you installed keeps working.
  - `Flow1` and `Flow2` fill the space they are given: no border, radius or minimum height.
  - Fixed: the browser cancelled every drop on `FlowCanvas`, because the canvas asked for `move` and the library allows only `copy`.
- fcedcd2: `GalleryView` draws a ring around a card with `data-state="selected"`. The skeleton card takes `media`, a 16:9 preview, and `footerSeparator`, and its `density` is the one of `Card`: `medium` is now 20px, and the default is `comfortable`, the 24px it had. In a `Collection`, `layouts.gallery` takes the shape of the skeleton in `loading`, and the first load shows three full rows of cards.
- adfd94e: `NavbarUserMenu` takes the items of the app one way: `MenuItem`s in `children`, under the name of the person and before the theme and sign out. `userActions` and the `NavbarAction` type are gone. `openOnHover` of `NavbarLinks` is gone too: a panel opens on a click or the keyboard.
- 650ca65: `@tc96/ui` and `@tc96/cli` now share one version and are released together. The number of `@tc96/ui` goes from 0.4.0 to 0.35.0, the next one of the CLI. `tc96 add` installs `@tc96/ui` at the version of the CLI you run; before, it took the latest or kept the one you had.
- f1522d6: `PageFrame` and `SingleShell` fit a phone and a tablet. When the space for the frame is narrower than 56rem, the sidebar leaves the side of the content, and `sidebarWhenNarrow` says where it goes: `bottom` (the default), `top` or `hidden`.
- dc219b0: `RecordDialog` has one way to do each thing.
  - `properties` of `RecordDialog` is gone: put the values in `RecordDialogBarShell`, or use `layout="bar"` of `RecordDialogForm`.
  - `title` of `RecordDialogForm` is gone: use `texts={{ title }}`.
  - `titleName` and `descriptionName` of `RecordDialogHeadline` are gone: the fields are named `title` and `description`.
  - The functions that only the form uses are internal: `defaultRecordDialogValue`, `formatRecordDialogStepCount`, `recordDialogMenuProperties`, `recordDialogStepProperties`, `recordDialogSteps`, `recordDialogTitleProperty`, `toggleRecordDialogProperty` and `visibleRecordDialogProperties`.
- 035ba8a: `RecordGroup` has one way to do each thing, and a group that shows rows only no longer loads the menus and the filter (69 KB gzipped to 19 KB).
  - Header commands go in `actions`: `RecordGroupAction` (an icon button, or a text button without `icon`), the new `RecordGroupActionMenu` and `RecordGroupFilter`. The `add`, `filter` and `viewAll` props are gone.
  - `RecordGroupItem` opens with `href`, `onClick` or `render`, with `meta` for text and `trailing` for controls. `RecordGroupLink`, `interactive` and the `children` of an item are gone.
  - The `icon` of `RecordGroupMetric` is a component, not an element.
  - Gone, with no use: `RecordGroupDivider`, `loading` of `RecordGroupRow`, `collapsible` of `RecordGroupSubgroup`, the columns of the metrics and `count` of `RecordGroupView`.

  `RecordGroupView` keeps its other props.
- c515593: `RecordPreview` is the one sheet, and `RecordPreviewView` builds it from a schema.
  - `RecordPreviewFrame`, `RecordPreviewRegister` and `RecordPreviewDecisions` are gone. Pass `title ?? 'Record'` and `status` to `RecordPreview`, a loading `RecordGroup` as `children` while the record loads, a `fields` group for the register and the buttons in `footer`.
  - `RecordPreviewStatus` has no `loading`; the `status` of `RecordPreviewView` still takes it. The `loading` text leaves the labels of both: no part showed it.
  - The icon of a tab now also comes from the icon vocabulary, as the icon of a group does.
- b08d7c7: `RecordProperties` shows the properties of its `schema`, in their order. `visible` is gone: it was a second way to say the same. To show some of them, pass a schema with those properties.

  A function written inline in `render` now gets the types of its context; before, its parameters were `any`.
- c070bde: The consumer can replace texts that were fixed: `closeProps` on `DrawerPopup`, `viewportProps` on `ToastProvider` and `AnchoredToastProvider`, `children` on `PaginationPrevious` and `PaginationNext`, and `closeLabel` on `RecordDialog` (`texts.close` in a `RecordDialogForm`). The sub-record dialogs of `Collection` name their close button with the `close` text of the vocabulary.
- 63286c4: `SearchInput` is a new pattern: an `Input` with a search icon at the start, with the `default` and `outline` variants. `outline` keeps the tokens of `Input` over a transparent background. `CommandInput` draws it.
- bbc72d4: The settings and state patterns have their own folders instead of sharing `surfaces/`.
  - `@tc96/ui/web/patterns/surfaces/settings` is `@tc96/ui/web/patterns/setting-surface`.
  - `@tc96/ui/web/patterns/surfaces/state` is `@tc96/ui/web/patterns/state-surface`.
  - `tc96 add settings` and `tc96 add state-surface` keep their names and write to `<patterns>/setting-surface/` and `<patterns>/state-surface/`. Delete `<patterns>/surfaces/` after the update.

  The exported components keep their names.
- 46c4cb8: A `Table` inside a `SettingsSection` lines up with the rows: its first and last cells have no side padding.
- 46c4cb8: `SettingsSectionTitle` takes `level={3}` for a group under another title: a smaller, muted `h3`.
- 4ca98ef: `MetricWidget` has two new prop names. `compact` is now `layout="row"`, since `density` has a `compact` of its own. `icon` is now `trailing`, since the slot also takes a menu or a toggle. The card looks the same; `data-compact` is now `data-layout="row"`.
- e2bce5d: `SettingsRow` names its slots like the rows of the other patterns, and `StateGuard` is gone.
  - `SettingsRow`: `startSlot` is `leading` and `endSlot` is `trailing`. The `data-slot` values stay.
  - `StateGuard`, `StateGuardProps` and `StateGuardState` are gone. Render the data when there is data, a skeleton while it loads and `StateSurface` with a `kind` otherwise.
- b293463: `ViewSettings` and `ViewSettingsMenu` export only what a consumer uses.
  - `ViewSettingsFieldSection` and `ViewSettingsShowAllFields` are internal: describe the fields in `fields` of `defineViewSettings`.
  - `useViewSettingsState` is gone: pass `defaultValue={restoreViewSettings(schema, stored)}`, or keep the value in your state with `value`.
  - `clearViewSettingsFilters`, `isViewSettingsModified`, `resetViewSettings`, `resolveViewSettingsLayout` and the type `ResolvedViewSettings` are internal: the menu applies them.
  - The type `ViewSettingsIconMap` is exported.
  - A menu with no footer item no longer ends in a separator.
- 6e08b27: **Breaking:** `view-settings-1` to `view-settings-5` left the catalog. The display menu is the `ViewSettings` pattern of `@tc96/ui`: use `ViewSettingsMenu` with a schema, or compose `ViewSettings`, `ViewSettingsMenuButton` and `ViewSettingsRadioMenu`. The data blocks already get it from `Collection`. Installed copies do not change.
- 8a1ac7e: `ViewSwitcher` has one way to be built, the schema, and its search starts empty each time it opens.
  - `ViewSwitcherMenu`, `ViewSwitcherSearch`, `ViewSwitcherItems`, `ViewSwitcherItem` and `ViewSwitcherCreate` are internal. Describe the views with `defineViewSwitcher`.
  - `useViewSwitcherState` is gone: pass `defaultValue={restoreViewSwitcherValue(schema, stored, views)}`, or keep the id in your state with `value`.
  - `variant` is gone, and `onValueChange` no longer receives `reason`, which had one value.
  - `listViewSwitcherViews`, `resolveViewSwitcherGroups`, `showsViewSwitcherSearch`, `viewSwitcherActionNames` and the types `GroupIdOf`, `RuntimeGroupIdOf`, `ResolvedViewSwitcherGroup` and `ResolveViewSwitcherOptions` are internal.
  - A long view name is cut in a narrow toolbar. It used to run out of it.
- cd2db6e: `Widget` takes a `description`: muted text under the title, in both variants. `productivity-widget-2` shows its description there, `productivity-widget-3` its trend and `productivity-widget-4` its countdown.
- 7afc1f0: **Breaking:** the CRM, Finance, Gamification and Productivity widgets left `@tc96/ui` and are now blocks, installed with `tc96 add`: `crm-widget-1` to `-4`, `finance-widget-1` to `-6`, `gamification-widget-1` to `-6` and `productivity-widget-1` to `-5`. Their texts moved to `labels`, they take `pending`, `error` and `onRetry`, and each one is at least 320px wide. `AssetStatWidget`, `BalanceWidget` and `AssetList` stay. See [Widgets are blocks](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#13-widgets-are-blocks).

  `WidgetFrame` is new: the card of a widget with its header and its loading, error and empty states. `WidgetActivityEntries` is exported too.
- aedc7f4: **Breaking:** the widgets have one way to do each thing.
  - `periods`, `period`, `onPeriodChange` and `periodLabel` are gone from `PipelineWidget`, `BalanceWidget`, `BudgetWidget`, `CashFlowWidget`, `MarketShareWidget` and `TaskProgressWidget`. Pass a `WidgetPeriodToggle` in `action`, which all six now take: `action={<WidgetPeriodToggle options={periods} value={period} onValueChange={setPeriod} />}`.
  - `TransactionsWidget` takes `expand`, like the other widgets, in place of `visibleCount`, `maxHeight`, `expanded`, `defaultExpanded`, `onExpandedChange`, `expandLabel` and `collapseLabel`. `data-expanded` moved from the card to the list.
  - `locale` is gone from `BudgetWidget` and `InvoiceStatusWidget`; use the `locale` of `format`.
  - `closeLabel` of `Deal` and `DealListItem` is now `meta`.
  - `trendDirection`, `transactionKind`, `orderQuests`, `whatsappHref`, `defaultVisibleCount`, `defaultExpandMaxHeight` and the type `RiskScoreStat` (use `WidgetStat`) are no longer exported.

  `onCopy` of `UpcomingEventWidget` now runs only after the link is copied.
- 41658f9: `StatList` (with `StatListProps`, `StatListAlign`, `StatListVariant` and `WidgetStat`) is exported again: the figures of a widget, each above its label and marked `data-stat`. `align="center"` centers them and `variant="muted"` puts them in a filled box. `crm-widget-5` and `team-widget-1` draw their figures with it, `crm-widget-4` draws each stage on `Gauge`, and `finance-widget-7` draws the change with `TrendIndicator` (`labels.trend` names the direction).

  `finance-widget-7`, `kpi-widget-1` and `revenue-widget-1` now mount `Widget`: each is a card titled by `labels.title`, and the range select of `revenue-widget-1` sits in the card header.

  **Breaking:** `finance-widget-7` has no search field: `query`, `onQueryChange` and the labels `search` and `searchPlaceholder` are gone. It takes `statusFilter` and `onStatusFilterChange`, a status filter menu in the card header, with the labels `filter`, `activeFilters` and `clearFilters`.

  **Breaking:** `finance-widget-8` left the catalog: one value with its change is a stat, not a widget. Build it as a `Widget` with `Amount` and `TrendIndicator`. Installed copies do not change.

  **Breaking:** `Widget` sets no width: the 320px minimum (`min-w-80`) of a titled widget is gone, and the container decides how wide it is. `gamification-widget-3` and `-4` are now a `Widget` with no title, without their own minimum width; `gamification-widget-4` lost its pill border.

### Patch Changes

- 92a33c4: `Card` sets its own radius: `--card-radius`, or `--radius-lg` when it is not set. Before, a rule of the theme CSS on `[data-slot="card"]` set it, so a card with another `data-slot` came out rounder than the rest. A card placed directly in a `CardFrame` follows the radius of the frame.
- 92a33c4: The scrollbars of `Collection` no longer cover the content: outside the frame in the table, the data grid and the list, and in a space of their own in the gallery, the kanban and the month of the calendar. The grid of `GalleryView` keeps 8px of inner space, so the shadow of the cards is not clipped at the edge.
- fcedcd2: The header of `DataGrid` stays in line with its columns when the grid is narrower than a long title.
- 2143c2f: The days of another month in `Calendar` use `muted-foreground` at full strength, so they reach a contrast of 4.5:1 over `bg-muted` in the dark theme.

## 0.4.0

### Minor Changes

- 3bc7462: First release of `@tc96/ui`, the tc96 design system as a package (ADR 0016): `@tc96/ui/tokens` and `tokens.css` with every theme preset, the DOM-free `@tc96/ui/core` (prop contracts, vocabulary and helpers), every web primitive and pattern from `@tc96/ui/web`, one primitive from `@tc96/ui/web/primitives/<name>`, the patterns under `@tc96/ui/web/patterns`, and `web/styles.css` and `web/theme.css` for apps without and with Tailwind v4.
- Primitives take their size and inner space from props, so classes no longer override them.
  - **Breaking:** `Button` has no `xs` or `icon-xs`; use `sm` or `icon-sm`. `IconFrame` and the `avatarSize` of `PersonProperty` have no `xs`; use `sm`. `Text size="xs"` stays.
  - **Breaking:** `Avatar` and `AvatarGroup` are sized by `size` (`sm`, `default`, `lg`, `xl`: 24, 32, 40 and 48px), not by class.
  - **Breaking:** `Button variant="link"` has no side padding.
  - `Card` takes `density` (`compact`, `medium`, `comfortable`: 16, 20 and 24px). The default, `comfortable`, is the space it had.
  - `SidebarInput` looks like `Input`, and disabled `Sidebar` items use the 64% opacity of the other primitives.

  The table in `docs/migrate-to-package.md` maps each old use to the new one.
