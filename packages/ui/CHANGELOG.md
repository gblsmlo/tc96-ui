# @tc96/ui

## 0.50.0

### Minor Changes

- fb72027: A dashboard is composed on six columns, and six dashboards left the catalog.
  
  - `PageFrameGrid` and `PageFrameGridItem` lay the content of a `PageFrame` on six columns, such as `span={4}` beside `span={2}`. The last two columns never go below the width of the side panel.
  - The stories `Dashboard1`, `Dashboard2` and `Dashboard3`, under `Blocks/Dashboards`, show a whole page with `AppShell`, a summary and widgets.
  - `FinanceWidget19` has the header of `Calendar1`: the buttons that change the month, the month as the title and the total, then `filter` and the `actions` menu. `title` is no longer drawn: it names the card for a screen reader. A month with no bill keeps its days, and `transactions` marks what was spent besides the bills and adds it to the totals.
  
  Change in your code:
  
  - `tc96 add` no longer installs `agent-dashboard-1`, `crm-dashboard-1`, `fulfillment-dashboard-1`, `legal-dashboard-1`, `revenue-dashboard-1` and `team-dashboard-1`, and their texts, such as `crmDashboard1Labels`, left `@tc96/ui/locales/pt-BR/blocks/dashboards`. A copy you have keeps working once its texts are in the app.
- 43557cb: `Hero3` and `Hero4` are new stories under `Blocks/Marketing/Hero`: a centered message over dots that light up under the pointer, and a centered message with the screen of the product below. `Hero1` and `Hero2` have a new layout, and the four show the `Navbar` above the section. The texts of the bar are `heroNavbarLabels`, in `@tc96/ui/locales/pt-BR/blocks/marketing`.
- fb5418c: The `lemind` theme takes a brass primary in both modes, in place of the brown and the cream. No other token changes.

### Patch Changes

- 43557cb: `Button` with `variant="outline"`, `"secondary"` or `"destructive-outline"` has a solid fill, so a pattern or an image behind it no longer shows through. The tint of each variant is drawn over that fill, so its tone can change slightly on some surfaces. `ghost` and `link` stay transparent.
- 43557cb: A submenu of `NavbarLinks` with one group of links is 18rem wide, where it took the width of two columns. With two groups or more it does not change.

## 0.49.0

### Minor Changes

- 8d9203c: Nine application blocks are now only stories.

  Change in your code:
  - `tc96 add` no longer installs `approval-1`, `changelog-1`, `customer-conversation-1` and `-2`, `jobs-1`, `onboarding-1`, `project-start-1`, `shortcuts-1` and `team-invite-1`. A copy you have keeps working; their stories, under `Blocks/Application`, show what to compose instead.
  - Their texts stay in `@tc96/ui/locales/pt-BR/blocks/application`.
- edf8728: The kanban card of `Crm2` counts the notes of a lead where it counted its documents.

  Change in your code:
  - `relatedCounts` takes `note`, and no longer `document`. `createRelated` and `viewRelated` report `kind: 'note'`.
  - The texts `createDocument`, `documents` and `viewDocuments` of `crm2Definition` are `createNote`, `notes` and `viewNotes`.
- bd8939b: Emails is a new category of blocks: invite, confirmation, password, task, notification, comment and mailing, as stories built with React Email. `react-email` is an optional peer dependency: install it only in the app that builds these e-mails.
- 9010aba: `List` has a `grouped` variant: the rows of one parent share one frame, with a line between them, instead of one card each. Put them in a parent with no gap, such as a `Stack` with `gap="0"`; in a `ul`, make each row the item with `render={<li />}`. It is not in `@tc96/ui/native`.
- 00e75c4: `Onboarding1` is another screen, with one question at a time, and `Onboarding2` is new.

  Change in your code:
  - `onboarding1Labels` of `@tc96/ui/locales/pt-BR/blocks/application` loses `errorTitle`, `finish`, `label`, `stepOf`, `steps` and `successDescription`, and `successTitle` is now a function that takes the name of the organization. If your copy of `onboarding-1` imports them, write its texts in your app.
- bae5f67: `Meter` has a `segmented` variant: the bar is split into `segments` equal steps, for a process read as a number of steps. `Meter` and `MeterIndicator` also take `tone` (`primary`, `success` or `destructive`), and `Meter` and `MeterTrack` take `size="sm"`, a bar of 6px. `CrmWidget9` draws its stages with it, so a screen reader hears the position in the pipeline in place of the list of stages.

## 0.48.0

### Minor Changes

- 8f60ba3: The teams of agents and the copilot conversations are now only stories.
  
  Change in your code:
  
  - `tc96 add` no longer installs `agent-teams-1`, `chat-conversation-1` and `chat-conversation-2`. A copy you have keeps working; their stories, under `Blocks/AI & Agents`, show what to compose instead.
- 23ae502: `CrmWidget4` shows the total it receives, and four widgets are now only stories.
  
  Change in your code:
  
  - `tc96 add` no longer installs `campaign-widget-1`, `campaign-widget-2`, `delivery-widget-1` and `delivery-widget-2`. A copy you have keeps working; the migration guide says what to compose instead.
  - `CrmWidget4` needs `total`, the amount of the whole funnel: it no longer adds up the stages. The share of each stage, which only a screen reader heard, is gone.
  
  Also:
  
  - `Amount` takes `density`, which draws it as the main value of a widget.
  - `CrmWidget5` to `CrmWidget8` format money in the language of `LocaleProvider`. `locale` still wins.
  - `email` in the labels of `CrmWidget2` and `CrmWidget8`, and `clearFilters` in the ones of `CrmWidget8`, are optional: the provider has them.
- The galleries of the data blocks show four cards per row, and a pinned record is a list row above them.
  
  - `GalleryView` takes `renderPinnedRecord`. The pinned records leave the grid for an area of their own above it, which stays in place while it covers at most half of its scroll box. Without the prop they are drawn as the other cards. The `data-slot` `gallery-pinned-card` is now `gallery-pinned-area`.
  - A `Collection` draws each pinned record of its gallery with `CollectionListRow`. `parts.records.list` replaces it, now also in a gallery with no list layout.
  - `Documents1`, `Finance8` and `Finance11` page by 12, 24 and 48, starting at 12, as `Documents2` does. A saved state with another size keeps it.
  - The record dialogs draw their properties with `variant="plain"`. The default of `RecordDialogForm` is still `badge`.
  
  Also:
  
  - An empty `TextProperty` follows its `variant`.
  - The title of a list row that does not fit ends with an ellipsis.
- ee47173: `DataGrid`, `DataTable` and `DataList` share their names, their API and their header.
  
  Rename in your code:
  
  - `ListView` is `DataList`, and its parts start with `DataList`: `ListRow*` is `DataListRow*`, `ListGroup` is `DataListGroup`, `ListViewHeader*` is `DataListHeader*`, `ListViewColumn` is `DataListColumn`. The `data-slot` values follow: `list-view*`, `list-row*` and `list-group*` are `data-list*`, `data-list-row*` and `data-list-group*`.
  - `createSelectColumn` is `createDataGridSelectColumn`, `createRowDragColumn` is `createDataGridRowDragColumn` and `PaginatedTable` is `DataGridPaginatedTable`.
  - `columnMenuLabels.getResizeLabel` of `DataGrid` is the prop `getResizeLabel`, as in `DataTable`. `columnMenuLabels.sortAscending` and `sortDescending` are gone.
  
  What changes on the screen:
  
  - The title of a sortable column is the same sort button in the three. In `DataGrid` the column menu (move, pin, hide) has its own button.
  - `useDataTable` sorts by default, as `useDataGrid` does. Pass `enableSorting: false` to keep plain titles, and always when a `header` draws its own button.
  - `useDataGrid` no longer resizes columns by default. Pass `enableColumnResizing: true` to keep it.
  - `DataList` resizes columns with `enableColumnResizing`, and takes `columnSizing`, `onColumnSizingChange`, `getResizeLabel`, `className` and `aria-label`.
  - `DataGrid` takes `getGroupLabel` and `getGroupIcon`, as `DataTable` does, and `meta.align` aligns its cells.
  - The list layout of `Collection` draws the sort button on a column with `sort`.
  - The data blocks sort from the title of each column that has a sort, and draw their properties with `variant="plain"`: the values that were badges in Projects, Support, Revenue, Campaigns, CRM, Legal, Finance, Inventory, Modules, Runtimes, Team, Agents and Calendar are plain.
  - The column titles of `DataGrid` and of the list layout of `Collection` draw no icon. `meta.type`, `DataGridColumnTypeIcon` and `DATA_GRID_COLUMN_TYPE_ICONS` stay exported, for your own use.
- 5698bcf: Sixteen data blocks are now only stories.
  
  Change in your code:
  
  - `tc96 add` no longer installs `agents-1` and `-2`, `campaigns-1` to `-3`, `inbox-1`, `inventory-1`, `modules-1`, `projects`, `revenue-1` and `-2`, `runtimes-1`, `support-1` and `-2`, `team-1` and `-2`. A copy you have keeps working; their stories, under `Blocks/Data`, show what to compose with `Collection`.
  - Their texts stay in `@tc96/ui/locales/pt-BR/blocks/data`.
- 235e92f: Two content editors are now only stories.
  
  Change in your code:
  
  - `tc96 add` no longer installs `content-editor-1` and `content-editor-2`. A copy you have keeps working; their stories, under `Blocks/Application/Content Editor`, show what to compose with the `rich-text-editor` pattern.
- 9d414ab: The blocks in Portuguese, with every text covered by a test.
  
  - New entries `@tc96/ui/locales/pt-BR/blocks/<entry>`, one per entry of `web/blocks`, plus the blocks that `tc96 add` installs.
  - `withTexts(source, texts)` in `@tc96/ui/core` applies them to a definition or a schema, by key and item id. Every other block takes them in `labels`.
  - Blocks format with the tag of `LocaleProvider`; `locale` still wins.
  - Widgets, record pages and record dialogs no longer keep English of their own over the provider: loading, error, notes, "View all" and the texts of the properties.
  - The ancestor title of a record dialog is `texts.titleAncestor` of its schema, and the finance dialogs take the title and the button of an edit in `labels.edit`.
  - A record dialog whose schema has no `texts.issues` shows a sentence for each error, and no longer its code (`required`).
  - Gone: `recordDialogNoteDisplayLabels` and `resolveRecordDialogNoteDisplayLabels`. `RecordSingleLabels` has `notes` and `notesPlaceholder`.
  
  See [The texts of the blocks](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#the-texts-of-the-blocks).
- 552f58c: One language for the whole app: `LocaleProvider` with `ptBR` from `@tc96/ui/locales/pt-BR`.
  
  - `LocaleProvider`, at the root, gives every primitive and pattern its texts, the vocabulary, the calendar names and the format of dates and numbers. A `labels` or text prop still wins. Without the provider everything stays in English and `en-US`.
  - New entries `@tc96/ui/locales/en` and `@tc96/ui/locales/pt-BR`.
  - `Collection`, `ActivityFeed` and the calendars no longer take Portuguese from `locale="pt-BR"`: `locale` only formats. Use the provider.
  - `ptBRVocabularyLabels` and `ptBRPropertyLabels` are gone: read `ptBR.vocabulary` and `ptBR.patterns.properties`.
  - The last argument of `resolveCollectionTexts` and `resolveConnectorState` is a vocabulary, not a locale.
  - `FlowCanvasLabels` takes four texts for screen readers: `edgeInstructions`, `stepInstructions`, `stepLockedInstructions` and `stepMoved`.
  - What a screen reader hears while dragging, on a number field and on the select-all checkboxes follows the provider too.
  
  See [One language for the app](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#16-one-language-for-the-app).
- efb1675: The four marketing blocks are now only stories.
  
  Change in your code:
  
  - `tc96 add` no longer installs `hero-1`, `hero-2`, `blog-section-1` and `blog-section-2`. A copy you have keeps working; their stories, under `Blocks/Marketing`, show what to compose instead.
- 0fce73e: The 48 settings blocks are now only stories.
  
  Change in your code:
  
  - `tc96 add` no longer installs the `settings-*` blocks. A copy you have keeps working; their stories, under `Blocks/Settings`, show what to compose instead.
  - `@tc96/ui/locales/pt-BR/blocks/settings` keeps every text, and no longer takes its types from the blocks.
- eaa63d3: The six summaries are now only stories.
  
  Change in your code:
  
  - `tc96 add` no longer installs `agents-summary-1`, `crm-summary-1`, `finance-summary-1`, `legal-summary-1`, `projects-summary-1` and `tasks-summary-1`. A copy you have keeps working; their stories show what to compose instead.
- 44ea3d6: The `twincan` and `lemind` themes trade colors, and each keeps its own primary. `twincan`, the default theme, takes the surfaces, text, borders, chart colors and sidebar that were in `lemind`, and `lemind` takes the ones that were in `twincan`. Status colors, shadows, radius and fonts stay the same, and no other theme changes.
- 9abc1da: `Widget` draws every state of a widget, so a block no longer has its own.
  
  - `empty` also takes `{ title, description, kind }`, drawn as a `StateSurface`; `kind` is `empty` or `no-result`.
  - `inlineState` draws the loading and error states in one row, for a widget with no room for a surface.
  - While `pending`, only the title and the description show as they are: a skeleton covers `action` and the `actions` menu, which keep their state and take no click or focus.
  - `CrmWidget5` to `CrmWidget7` show their error inside the card. `ProductivityWidget6` and `ProductivityWidget7` show loading, error and empty in one card in place of the grid.
- 7274c6b: 18 widgets are now only stories.
  
  Change in your code:
  
  - `tc96 add` no longer installs the blocks of `gamification-widget`, `kpi-widget`, `productivity-widget`, `project-widget`, `revenue-widget` and `team-widget`. A copy you have keeps working; their stories show what to compose instead.

## 0.47.0

### Minor Changes

- f4fc933: `resolveShellLocation` reads the address against the navigation of the shell and returns the groups with `active` set, for `AppShellNav`, and the trail, for `AppShellMainHeader`. `page` names a record under an item, and `root` a first step such as the settings.
- e5b42de: `AppShellPageActions` puts the actions of a page in the main header of the shell: the page writes them beside its content, at the `end` of the header or after the `breadcrumb`, and they keep its state and leave with it. An app no longer needs a context and an empty element of its own for that.
- 3eb6a2a: A `Collection` downloads the dialogs of the sub-records only when someone opens them. A screen without sub-records no longer carries the checklist, the record dialog and the libraries under them: 55 KB less with gzip.
  
  The skeletons of the data grid and of the calendar load with their layout, 16 KB less with gzip on every other screen.
  
  `DataTable`, `DataGrid` and `Collection` download the drag library only when their rows can be reordered, 42 KB less with gzip on the others. The drag handles are disabled until it arrives.
  
  The table engine downloads with the table or the data grid, 22 KB less with gzip for a screen that opens on a list, a board, a gallery or a calendar.
- fd86886: `Collection` now has the parts of a record: `CollectionTitle` for the title cell, `CollectionListRow` for the list, `CollectionKanbanCard` for the kanban and `CollectionGalleryCard` for the gallery. The last three take the props of a record renderer as they come, so `records: { gallery: CollectionGalleryCard, kanban: CollectionKanbanCard, list: CollectionListRow }` draws a whole screen without a component of your own; `caption`, `leading`, `footer` and `media` add what your record has.
  
  Every record renderer also receives `title`, `openLabel`, `selectLabel` and `onOpen`, which is set only on a record that opens.
  
  The data blocks are drawn with these parts. A record without `onAction` no longer shows a control that opens nothing, a card shows that its record is selected, and the list of `Crm2` shows the marks of a record.
- 996d522: `AppShellSearch` and `NavbarSearch` download their dialog when the button is hovered or focused, or when the shortcut is pressed: a full shell is 9 KB smaller with gzip. The hint shows `Ctrl K` outside Apple devices, where it always said `⌘ K`, and a screen reader now hears the shortcut from the button instead of the keys beside it.
- ee68723: Four record pages: the contract, the case, the appointment and the note.
  
  - `RecordSingleContract1` is the page of a contract, with a rich text, and the totals of the fees, the costs and the installments in the sidebar.
  - `RecordSingleLegal2` is the page of a case with no lawsuit of its own, with the totals of the fees and what it relates to in the sidebar.
  - `RecordSingleCalendar1` is the page of an appointment, with a description edited in place; without the handlers it shows the appointment of somebody else.
  - `RecordSingleDocument1` is the page of a note, whose text takes the page.
  - `RecordGroupMetric` has `iconVariant="frame"`, which draws its icon in a frame.
  - A section of a `RecordGroup` schema takes `count: false`, and the associations of a record no longer number their subgroups.
  - `SingleShell` with no `sidebar` centers the header and the body in one column.
  - A copyable value as wide as its row no longer scrolls the page sideways.
- 9b81ec8: An app no longer listens to the page around a record to save its text or to copy a masked value.
  
  - `RichTextEditor` has `onFocusChange`, called when the focus enters the editor and when it leaves, with its toolbars and menus counted as inside. The record pages take it in `notes`.
  - `RecordProperties`, `RecordPropertyValue` and `TextProperty` have `copyText`, which gives the copy button the whole text of a value that is masked on screen, at once or as a promise. The record pages take it as `propertyCopyText`.
- 64e8555: Every page of one record has its name in the singular. Rename the import, the props type, the labels and the schemas with it:
  
  - `RecordSingleAgents1` is `RecordSingleAgent1`.
  - `RecordSingleCampaigns1` is `RecordSingleCampaign1`.
  - `RecordSingleContacts1` and `RecordSingleContacts2` are `RecordSingleContact1` and `RecordSingleContact2`.
  - `RecordSingleTasks1` is `RecordSingleTask1`.
- 0de91fd: The record pages (`RecordSingle*`) have less for an app to write around them.
  
  - While `pending`, a page shows nothing of the record before. Seven of them kept its activity, contacts or documents on screen.
  - Every page takes `addableGroups`, the groups that show their add button, and `propertyAccess`, which hides or locks a property. Only `RecordSingleFinance1` had them.
  - `SingleShell` is an `article`, named by the title of the record in the blocks, and fills the height of its parent. Remove the `article` you had around it.
  - The children of the `sidebar` of `SingleShell` are 8px apart, not 16px. A page that wrapped them in its own column looks the same.

### Patch Changes

- f5fd586: The props of the property components (`DateProperty`, `SelectProperty`, `TagsProperty` and the others) carry their description, so the editor shows it on hover.
- 1a48202: Drawing one icon of the vocabulary no longer brings all 76 of them: each group (`statusAppearance`, `propertyIcons`, `viewSettingsIcons` and the others) keeps only its own. A `Collection` screen is 10 KB smaller with gzip.

## 0.46.0

### Minor Changes

- 9f0e229: The flow editors are also in the package: `Flow1` and `Flow2`, in `@tc96/ui/web/blocks/application/flow`. `tc96 add` still installs them as source, and now also writes their index.

  `@tc96/ui/web/blocks/auth` also exports `AuthSplitLayout`, the two-pane frame of the `-6` auth blocks, for the pages an app draws in the same frame.

## 0.45.0

### Minor Changes

- 44b37ac: The collections of the CRM, finance and legal are also in the package, in `@tc96/ui/web/blocks/data`, and two entries are new: `@tc96/ui/web/blocks/dashboards`, with the finance dashboards, and `@tc96/ui/web/blocks/widgets`, with the CRM and finance widgets. `tc96 add` still installs them as source, and now also writes the index of `dashboards` and of `widgets`.

  Each block is now a file of its own inside the package, so importing one no longer brings parts of the others of the same entry with Bun's bundler.

## 0.44.0

### Minor Changes

- 74936fd: The Auth blocks and the blocks of a record are also in the package: `import { Login6 } from '@tc96/ui/web/blocks/auth'` and `import { RecordDialogTasks1 } from '@tc96/ui/web/blocks/records/record-dialog'`, with `record-group`, `record-preview`, `record-properties` and `record-single` beside it. They come with the package version and need no copy: your app writes only the wrapper with its data, texts and actions. From now on the names, props, labels and schema ids of these blocks are public API. `@tanstack/react-form` becomes a dependency of the package. `tc96 add` still installs them as source, and now also writes the index of `auth`.
- 1de9293: `Collapsible` takes `expandedFrom`: below that width of its container the panel collapses, and from it up the panel is always shown and the trigger is hidden.
- 0de0595: The blocks `document-editor-1` to `document-editor-5` are `content-editor-1` to `content-editor-5`, in the Application category: `DocumentEditor1` is `ContentEditor1`, and its types follow. The CLI answers the old names, `rich-text-editor-*` included, with the new ones. Installed copies do not change.
- 6e8ccdb: `crm-summary-1` enters the catalog, in Summary: the leads waiting for a first contact, the follow-ups of the next days, the open pipeline with the stalled deals and what was won in the month against the goal. The app passes every total ready.
- 6e8ccdb: `finance-summary-1` enters the catalog, in the new Summary category: the cash balance with its trend, what is to receive with the overdue part, the bills of the next days and the result of the month, side by side. In one column each card collapses to its number, and opens its drawing on demand.
- a44276a: `finance-widget-19` enters the catalog: the bills of a month on the days they are paid, tied by color to a legend of categories. A wide card writes the bills in each day; a narrow one, or `display="dots"`, draws one dot per category. Hovering, tapping or pressing Enter on a day opens its bills, with amount and category.
- a44276a: `finance-widget-18` enters the catalog: a month as a grid of days, each marked as positive or negative, with arrows to change the month. A wide card, such as three of four columns, writes the amount in every day and the result of the month beside the title; a narrow one, such as one column, shows the amount of the day a person picks. `showNet={false}` hides the result of the month.
- 7e95f9a: The calendar and document collections and the first screens of a chat app are also in the package: `Calendar1`, `Documents1` and `Documents2` in `@tc96/ui/web/blocks/data`, and `ChatInit1` to `ChatInit6` in `@tc96/ui/web/blocks/ai-agents/chat-init`. `tc96 add` still installs them as source, and now also writes both indexes.

  `ChatInit6` takes `deadlinesHref`: the alert then links to that page instead of opening the list. The `createdAt` of an activity of `ChatInit5` and `ChatInit6` is optional; without it the row has no time. `RecordDialogDocuments1` and `RecordDialogDocuments2` take `editorLabels`, the texts of the toolbar and of the menus of the editor, which were only in English.
- 6e8ccdb: `legal-summary-1` and `agents-summary-1` enter the catalog, in Summary: the four numbers of a law office (deadlines, publications, hearings, cases) and of who runs AI agents (requests waiting for a person, runs, success rate, cost). In one column each card collapses to its number, and opens its drawing on demand.
- 6e8ccdb: `projects-summary-1` and `tasks-summary-1` enter the catalog, in Summary: the four numbers of a project portfolio (projects by health, milestones, hours, cost) and of the tasks of a team (due, blocked, open, completed). The app passes every total ready.
- 7e95f9a: **Breaking, in `tc96 add`:** `record-dialog-goals-1`, `record-dialog-goals-2`, `record-dialog-projects-1`, `record-dialog-projects-2` and `record-dialog-tasks-2` left the catalog with no new name. Installed copies do not change. The other blocks that changed name or props in this version are in `docs/migrate-to-package.md`.
- 0de0595: The blocks of a record are also imported by kind: `import { RecordDialogFinance8 } from '@tc96/blocks/records/record-dialog'`, and the same for `records/record-group`, `records/record-preview`, `records/record-properties` and `records/record-single`. `tc96 add` writes each index with the blocks you have installed. The long path of each block still works.
- 717107b: `TagsProperty`, and a `tags` field of `defineRecordGroup`, `defineRecordPreview`, `defineRecordProperties` and `defineRecordDialog`, take `display: 'summary'`, which writes the choices in one button that opens the list. `valueIcon` (`icon` in `TagsProperty`) replaces the tag icon, an option with `exclusive: true` clears the others, and `allowEmpty: false` keeps the last choice. The list shows the icon of each option. A `select` field takes `valueIcon` too, shown when the chosen option has no icon. A `slot` section of `defineRecordPreview` with `keepWhileLoading: true` stays while the record loads. The vocabulary has the property icons `private`, `public`, `reminders` and `repeat`.

  In the blocks `record-preview-1`, `-2` and `-3`, the tags are a count, the reminders have a bell, the repeat has its arrows and the visibility is a list of choices: Public or Private, which stand alone, or any of Owner, Team and Followers. Its value is now a list: `['public']` in place of `'everyone'`, `['team']` in place of `'team'` and `['owner']` in place of `'owners'`.

  The activity tab of `record-preview-2` is now the `Activity` pattern with a comment field, filled by the new prop `activity`. It was a list group: `value.activity` and `groups.activity` are no longer read, and `activityRecordGroupSchema` left the block.

  The new block `record-group-activity-1` is the activity of a record with comments, answers, filters and a comment field. The record pages, `record-preview-2` and the new block mount the same component, `RecordGroupActivity`. It takes the place of `record-activity-1`, which left the catalog: the CLI answers the old name with the new one.

  The block `record-summary-1` left the catalog with no new name: use `RecordGroupView` with a `fields` schema. Installed copies do not change.
- 0de0595: `defineRecordProperties` and `defineRecordDialog` take `multiple: true` in an `email` or a `phone`, which then holds a list, and `display: 'choices'` in a `select`, which shows its options as buttons. `RecordDialogForm` takes `onCreateOption`, by property id: a `searchable` select gets a command that creates an option from the searched text, and the form picks it. `count` of `RecordGroupView` takes a text. `RecordGroupSubgroup` and a section of a list schema take `collapsible: false`, which leaves them open with no chevron.

  The new block `record-group-properties-1` is the properties of a record as a group with a title, with a schema per subject.

  The grid of properties at the top of a record page has a block per subject, with the schema of that page: `record-properties-agents-1`, `-campaigns-1`, `-finance-1` and `-tasks-1` are new, and the properties of `-contacts-1`, `-leads-1` and `-legal-1` changed (`docs/migrate-to-package.md`).

  In `defineRecordProperties`, `copyable` also works in an `email` and in a `phone`, `link: true` ends a `text` with a button that opens the address, and `hideEmpty: true` leaves an empty property out of `RecordProperties`. The text labels of the properties have `open`. The count of tags is in lower case and never truncates. The vocabulary has eight more property names: `company`, `email`, `end`, `phone`, `source`, `taxId`, `team` and `updatedAt`; an app that writes its own `VocabularyLabels` adds them.

  The new blocks `record-group-schedule-1`, `record-group-info-1`, `record-group-files-1`, `record-group-contact-1` and `record-group-associations-1` are the schedule of a record, its data (ID, dates and who created it), its documents, its contact and its associations: contacts, tasks and appointments. The group `associations` takes the place of `contact` and `related` in `record-single-crm-1` and of `people` in `record-single-contacts-2`. In the record pages, the icons of the contact and of the people have no frame.

  The blocks `record-dialog-leads-1`, `-contacts-1`, `-finance-8` and `-finance-9` are built from a schema, so their props changed: `docs/migrate-to-package.md` has the new names. Installed copies do not change.

  The record previews and the record pages share one schema per group. In the group of the record, `createdBy` is a person: pass its id in the value and the people in the options. In the group of a lawsuit, `claimAmount` is money in cents, `instance` is a choice and `jurisdiction` left it.

  In the Storybook, the blocks of a record are on five pages: Record Group, Record Properties, Record Preview, Record Dialog and Record Single.
- 6e8ccdb: The blocks of Summary are built from a schema: `defineSummary` declares the numbers and their texts, and the app passes one ready `value` per number. `tc96 add` also writes the index of the category with the blocks you installed, so they are imported as `import { LegalSummary1 } from '@tc96/blocks/summary'`.
- 976df1d: The task collections are also in the package: `import { Tasks1, tasks1Definition, tasks1Parts } from '@tc96/ui/web/blocks/data'`, with `Tasks2` and the types of a task beside them. Your app extends the definition and the parts, and needs no copy. `tc96 add` still installs them as source, and now also writes the index of `data`, with the calendars, documents and tasks installed.

## 0.43.0

### Minor Changes

- 7e0e88c: `CollectionFavoriteMark`, the star after the title of a record in a `Collection`. With `onFavoriteChange` it is a button: filled and always visible on a favorite, shown on the others while the row is hovered or focused. Without it, it is a filled star on a favorite and nothing on the others. `Collection` reports the change as the `favorite` or `unfavorite` action; the app stores it.
- 7dbfa6b: `Collection` takes the favorite and the pin of a record from its definition: `record.favorite` and `record.pin`, each with the boolean `field` that holds it and an optional `when`. The collection adds the actions (in the selection bar of the table, the data grid and the list, before More actions, and in the menu of a kanban or gallery card), the Favorites view at the end of the view switcher (`state.view` is `'favorite'`, with `counts.favorite`; a definition without fixed views gets a Favorites filter in the display menu instead), the texts, and the `marks` each cell and record renderer places after the title. A pinned row stays under the table header, a pinned kanban card at the top of its column and a pinned gallery card in the first cells of the grid. `KanbanView` and `GalleryView` take `getRecordPinned`, and `CollectionPinMark` joins `CollectionFavoriteMark`. The app stores both fields.
- 6a3dbc6: **Breaking, in `tc96 add`:** `documents-1` and `documents-2` no longer draw the strip of pinned documents above the gallery cards, because the pinned cards now stay in place in the gallery itself. The `pinnedRecords` prop, `DocumentsPinned`, `DocumentsPinnedProps` and the `unpinRecord` text are gone: remove the prop and put the pinned records first in `records`. Installed copies do not change.
- d7335e6: **Breaking:** the gallery has no selection. In `Collection`, a gallery renderer no longer gets `onSelectedChange`, `selected` is always `false` and the selection bar is not drawn; the menu of each card (`rowMenu`) offers every action, those with `on: 'selection'` included, so a gallery card must place `rowMenu`. `GalleryView` no longer draws a ring around a card with `data-state="selected"`. The cards of `documents-1` and `documents-2` lose the select box, and `documents2Definition` no longer sets `selection`.
- 53836c9: Four widgets to log worked hours enter the catalog: `timesheet-widget-1` (through the day, with a timer or a typed duration), `timesheet-widget-2` (the whole week as a grid), `timesheet-widget-3` (the time on one task) and `timesheet-widget-4` (the running timer in one line, for the bar of an app).

### Patch Changes

- 57a2100: `Collection` keeps the keyboard focus on a control inside a table cell, and on the row menu button, when new `records`, `catalogs` or `parts.options` arrive. Before, both tables remounted every cell.
- 29c027a: `DataTable` no longer shows the scrolling rows through a 1px gap above and below the rows `getRowSticky` keeps under the header.

## 0.42.0

### Minor Changes

- Four settings blocks enter the catalog: `settings-account-5` (credit balance, auto-reload and grants), `settings-account-6` (usage and cost by billing period), `settings-security-2` (password, passkeys and recovery codes) and `settings-security-3` (active sessions).
- 03021f3: The vocabulary has five new states, `idle`, `running`, `paused`, `online` and `offline`, for agents and runtimes. An app that keeps a full `Record<DomainState, …>` adds these keys.

  Fifteen blocks for apps with AI agents enter the catalog, under the new `agents` domain: `settings-agent-1` to `settings-agent-9` (identity, execution, access, environment, arguments, capabilities, skills, MCP servers and apps), `agent-teams-1`, `record-single-agents-1`, `agent-dashboard-1`, `agents-1`, `agents-2` and `runtimes-1`.
- bf6363b: `Badge` has no status color anymore: `variant` lost `error`, `info`, `success` and `warning`. A status is a `StatusBadge`; a category or a tag takes `secondary` or `outline`. The `badgeVariant` of a `DataGrid` column and the `tone` of a `NavbarSwitcher` option lost the same values.

  A `DataGrid` column takes `statusTypes` in its `meta`, a map from a cell value to a type of status: the cell draws a `StatusBadge`, which keeps its contrast on a selected row.

  `TrendIndicator` lost `variant`: it is always a colored arrow and text, with no background.

  The blocks draw every status with `StatusBadge`. In the dashboards, `record-activity-1` and `record-summary-1`, a badge `tone` is now a type of status (`run` or `plan` in place of `info`), and `priority` of `team-dashboard-1` is a text.
- 7be6025: `--card-shadow` is now an alias of Tailwind's `--shadow-xs` in every theme and in both modes. In light the card looks the same; in dark its shadow is lighter than before, and `--shadow-color` no longer tints it. A theme can still set its own `--card-shadow`.
- `crm-1`, `crm-2` and `crm-4` offer archive and unarchive on the selection only, no longer on each row.
- 65fe695: Eleven blocks for the pages of a personal and household finance app. Data: `finance-7` (account balances), `finance-8` (credit cards), `finance-9` (card invoice), `finance-10` (monthly budget), `finance-11` (savings goals), `finance-12` (investment holdings) and `finance-13` (purchase wishlist). Also `finance-widget-17` (the decision to buy one wish), `finance-dashboard-2` (the report of a person or a house), `settings-preference-4` (currency, start of the month and formats) and `settings-workspace-3` (the home and private workspaces).
- 7be6025: `lemind`, a new theme for the Lemind app: the `stone` theme with a brown primary in light and a cream one in dark, and in light an off-white page with white cards and a darker sidebar. Install it with `tc96 add --theme lemind`.
- fe776c2: `@tc96/ui/native` is a new entry, a pilot, with React Native `Alert`, `AlertDialog`, `Badge`, `Button`, `Card`, `Checkbox`, `Empty`, `Field`, `Input`, `Select`, `Spinner`, `Switch`, `Tabs`, `Text` and `ToggleGroup`, and the patterns `Activity`, `Chat`, `CheckboxCard`, `Checklist`, `Composer`, `List`, `RecordDialog`, `RecordGroup`, `RecordStatusList`, `SearchInput`, `SelectProperty`, `SettingsSection`, `StateSurface`, `StatusBadge` and `Wizard`, styled by Uniwind. `@tc96/ui/native/router` holds the shell of an Expo Router app, with the tabs and the stack of the platform: `ShellTheme`, `ShellTabs`, `ShellStack` and `ShellScreen`, and `ShellFloatingTabs`, a tab bar that floats over the content. `@tc96/ui/native/theme.css` holds the default preset and `@tc96/ui/native/themes` every preset with final values. `react-native`, `uniwind`, `@rn-primitives/checkbox`, `expo-router` and `react-native-screens` are optional peers, so a web app installs none of them. `@tc96/ui/core` gains the contracts of `Alert`, `AlertDialog`, `Badge`, `Empty`, `Field`, `Select`, `Spinner`, `Switch`, `Tabs` and `ToggleGroup`, and of the patterns.
- The copy button of a plain `TextProperty` now shows on hover and keyboard focus, also inside a row that opens, and shows a check for 2 s after a copy. `IconLabelProperty` and `TextProperty` take `trailingVisibility` (`hover` by default on `plain`, `always` on `badge`).
- 7be6025: The value of a property is drawn in the text color (`--foreground`, or `--secondary-foreground` on the filled badge) instead of `--primary`, so every column of a table reads in one color in a theme with a colored primary.
- 52692b2: `@tc96/ui` accepts any React 19 from 19.1.1 on: the `react` and `react-dom` peers are now `^19.1.1` instead of exactly `19.1.1`.
- a96dbd0: `record-single-crm-1` takes `notes`, a rich text under the properties, in place of the plain `description`, like the other pages of the CRM. Without `onValueChange` the text is read-only.
- ae61bf6: `record-single-crm-1`, `record-single-contacts-1` and `record-single-contacts-2` take `onTitleChange`, which makes the title a field, with its accessible name in the label `title` ("Title" by default). Without it the title is plain text, as before.

  `record-single-contacts-2` takes `notes`, a rich text under the properties, in place of the plain `description`, like the other record pages. Without `onValueChange` the text is read-only.
- 59d2f68: Twincan, the default theme, has softer tones: text sits one step inside the stone scale, the sidebar is set apart from the page and the dark card stands further from its background. `RecordPreview` and `RecordDialog` paint the page tone (`bg-background`) instead of the popover one, so a card inside them keeps the step it has on the page.

### Patch Changes

- e769bcd: A selected row or cell of `DataGrid` has the softer background of a selected `DataTable` row, so muted text and the error of an invalid cell keep 4.5:1 in dark. `TrendIndicator` mixes its color with the text color for the same reason.

## 0.41.0

### Minor Changes

- 1ae1b03: `campaigns-3` lists the campaigns of a business on any platform, with status, period, budget and the leads and signed contracts each one brought. `record-dialog-campaigns-1` to `record-dialog-campaigns-4` create a campaign, an ad set, an ad and a lead form, `record-single-campaigns-1` is the page of one campaign, with its numbers in the card `campaign-widget-1` (`campaign-widget-2` has a tile with an icon per number, two per row), and `record-preview-1` has a campaign schema, `recordPreview1CampaignSchema`.
- 4691225: `RecordGroupCollapsibleItem` is a list row that folds its sub-items, closed at first, and an item of a `RecordGroupView` list takes them in `items`, with `labels.itemEmpty` for an empty one. `SingleShellSections` stacks the groups that close the body of a `SingleShell`, 32px under the content. The record pages take `onItemAction`, which gets the command chosen in the menu of a group item.
- 6fa42ee: Three pages of one finance record, on the order of the other record pages. `record-single-finance-1` is an entry, from the lists of entries, receivables and statement lines: its state, amount, due date and account, with the installments, the charge and its contract, the counterpart account, the fee type, the reason of the discount and the paid amount with its difference only when the entry has them. `propertyAccess` locks or hides its properties one by one, `addableGroups` says which groups have an add button, `onTitleChange` makes the title a field and `onItemAction` gives each installment and each document a menu. `record-single-finance-2` is a payment: the transaction, the refund when there is one and the events of the payment provider in the activity. `record-single-finance-3` is the money held for one client: where to pay the client, who answers for it and its tags in the properties, and the cases and the movements in and out in the sidebar. The groups of the sidebar start closed. Each has `notes`, a rich text under the properties, and takes `summary`, first in the sidebar and before the activity in a narrow page, where the app mounts `finance-widget-3`, `finance-widget-4` and `finance-widget-9`. A state the app derives, overdue or failed, is shown and never offered.

## 0.40.0

### Minor Changes

- 9a9faa7: `customer-conversation-1` is the inbox of a support team that answers customers on several channels: the conversations with their views, filter and sort, the open conversation with its messages, system events and private notes, a composer that replies or adds a note from a menu inside its box, and a fixed panel with the contact, the conversation and the previous conversations in tabs. Below 72rem the panel opens as the modal preview, and below 56rem the list opens in a sheet. `RecordPreviewContent` draws a `defineRecordPreview` schema, in tabs or groups, with no sheet, for a panel that stays beside the content; `RecordPreviewView` mounts it and keeps its props.
- 58717cc: `customer-conversation-2` is the inbox of `customer-conversation-1` with panels that collapse. The conversations collapse to a floating dock with the avatar, the channel and the unread count of each one, which still opens them, and the details to a rail with the icon of each tab, which expands them on that tab. A button on each side of the header collapses its panel, and one in the dock or the rail brings it back at the width it had. `listOpen`, `defaultListOpen` and `onListOpenChange`, and the same three for `details`, let the app save the choice; without a value the block keeps it. Below 72rem the header opens the details as the modal preview, and below 56rem it opens the conversations in their sheet.

## 0.39.0

### Minor Changes

- ab36ed0: `ActivityFeed` takes `collapsible` and `defaultOpen`: its title, with a chevron before it, shows and hides everything under the header, and `ActivityHeader` takes `collapsible` for a feed composed by hand. `RecordGroup` takes `chevron="start"` to draw its chevron before the title.
- da17b57: A connector entry of `ActivityFeed` takes `body`, the whole text of what the connector brought, such as a court publication. It shows under the state with its line breaks kept, and `foldUpdates` never folds an entry that has one.
- 038fa78: `ActivityFeed` reads as a conversation: `seenAt` counts what is new beside the title. `onMarkRead` is the command of the header menu that clears it, before "Clear filters", and `onMarkEntryRead`, with `readIds`, the command in the `…` menu of each new entry; `foldUpdates` folds the updates between comments into one line. `viewerId` leaves out what the reader did, `renderReply` draws the field of an answer inside its thread, and a comment takes `pending` while it is being sent. The texts come from the new labels `unreadCount`, `markRead`, `markEntryRead`, `updates` and `sending`.
- da17b57: **Breaking.** A row of `ActivityFeed` has one `…` menu and one icon:
  - `renderTrailing` left: pass the commands in `entryActions` and handle them in `onEntryAction`, with the name of the menu in `labels.entryActions`. `details.trigger` gives the button back, to return the focus to it.
  - `renderLeading` left, and `ActivityItem` takes `icon` or `person` in place of `leading`: an icon is drawn in a rounded `IconFrame` of size `xs`, a person as an `Avatar` of the same 24px, with `imageUrl` or the initials. A row has no input. The leading track of `ActivityItem` and `ActivityComposer` is 24px in place of 32px, so pass the avatar of the composer in 24px.
  - `brands` draws the brand of a connector, an `@thesvg/icons` module by connector id, in the frame of its rows.

  `RecordGroupActionMenu` takes `triggerRef` and `selectOnClose`, which calls `onSelect` after the menu closed. In the blocks, the actions of an activity row are in its menu and the comment field of the record pages has the format of the default `Composer`.
- da17b57: `ActivityFeed` groups its entries by day, person or kind, or shows one list. The schema takes `groupBy` (`label`, `options` and `default`), the header menu offers the options beside the sort, with `none` first and a line under it, and `ActivityValue` carries the choice in `groupBy`. Without it the feed stays grouped by day.
- da17b57: `ActivityFeed` is drawn in the shell of `RecordGroup`, and `ActivityHeader` with its header: the same title, surface and collapse. The `count` is a neutral badge inside the title, so it is part of the name of the region, and in the feed it hides while `loading`. The entries, the days and the composer do not change.

  `ActivityFeed` takes `footer`, after the last entry and before the composer: "View all" of the record pages goes there, out of the header.
- dda8a1b: `ChatsPanel` in `card` and `inset` takes the surface of `RecordGroup` and `Widget`: the `Card` with its fill, border and shadow, in place of the flat muted panel.
- f82f8d3: `ChecklistGroup` takes `chevron="start"` to draw its chevron before the title, as `RecordGroup` does, and its rows keep the gap of the rows of a record group (4px, 2px before).

  `record-single-tasks-1` follows `record-single-legal-1`: the sub-tasks sit in the same column as "Now" and the activity, with the same spacing and the chevron before the title, and the activity counts only what is new, newest first and with no folded updates, with its filters, grouping and sort in the menu of its header. Pass `activities` filtered and sorted from `activityValue`; its schema also accepts e-mails (`kind: 'connector'`). `record-single-crm-1`, `record-single-contacts-1` and `record-single-contacts-2` draw the same activity.
- 26c748b: **Breaking.** The lists of the CRM are one per kind of record:
  - `crm-1` is the people only, in a table with their company, job title and LinkedIn. `kind`, `stageId`, `ownerId`, `summary` and `relatedCounts` left the record, `stages` and `owners` left the props, and the board by stage left the block. Its `key` is `crm-people`.
  - `crm-2`, the leads, has a table and shows the company, the main contact and the expected close. A lead takes `company` and `closeDate`, and no longer `kind`.
  - `crm-4` is new: the companies in a table, with their website, owner, industry and address.

  The migration is in section 10 of `docs/migrate-to-package.md`. Installed copies do not change.

  The pages `record-single-crm-2` to `record-single-crm-4` show who created the record (`createdBy`), and the page of the company lists its people before its opportunities.
- 40efdd1: `crm-widget-8` is the card for the page of a contact: a chart of the calls, messages, meetings and tasks by period, with a filter of kinds in the header, takes the place of the photo, name and email of `crm-widget-7`, over the same figures, deals and button. `phone`, `whatsapp` and `email` each add an icon link beside the button. `ChartLegend` takes `layout="row"` to stay on one line.
- 1f10b1f: `RecordGroup` shows the count beside its title in a neutral `Badge` in place of muted text. `RecordGroupView` and the header of the Flow step library follow it.

  The actions of `ActivityHeader` take a line of their own when they do not fit beside the title.
- b1b2f6e: `RecordGroupView` and `RecordPreviewView` bring the icons of the item actions `download`, `edit`, `pay` and `remove`, with no `icons` prop.

  The blocks `record-group-1`, `record-group-2` and `record-group-3` left the catalog: use `RecordGroupView` with a schema. Their schemas are in `docs/RECORD_GROUP_SCHEMAS.md`, ready to copy. Installed copies do not change.

  The "See more" button of `chat-init` blocks and of `settings-module-1` is `secondary`.

  A badge of `RecordGroupView`, in a list item or a `badge` field, is a `StatusBadge` and takes `status` in place of `tone`. `RecordStatusBadge` left the package: use `StatusBadge`. The state of a connector in the activity and the logs of the Flow inspector use it too.

  `StatusBadge` has a lighter background and a text with more contrast in every status but `default`, and `plan` takes the color of a task not started, `--muted-foreground`, in place of an outline.
- 1f10b1f: A `list` schema of `RecordGroup` takes `iconVariant: 'plain'`, which draws the icon of the items with no frame, in the color of their `tone`; a checkbox or a spinner in its place takes the same width. Every list of the `record-single-*` blocks uses it.
- b25fd27: `RecordGroup` (`card` and `inset`), `Activity` `card` and `Widget` share one surface: the `Card` with its fill, border and shadow. The group is no longer a muted panel, its padding is 16px and its title is semibold. `Widget` shows its border, and with `density="compact"` its title is 14px. `RecordGroupMetric` is filled with `--muted`.

  `--card-shadow` is lighter in the light mode of every preset: `0 1px 2px 0` at 5%.
- 51cd2ac: Five blocks draw the page of one record on `SingleShell`: `record-single-legal-1` (lawsuit), `record-single-crm-1` (a CRM record, such as a lead or a deal), `record-single-contacts-1` (person), `record-single-contacts-2` (company) and `record-single-tasks-1`. Each record is one screen: it shows the properties and, under a line, the content of the record, what waits for the user, with the recommended commands in a menu, and the latest activity, closed at first, and documents and money stay closed in the sidebar. The button of the documents shows all of them in place. The activity reads as a conversation: what is new since `activitySeenAt` is counted in the title and marked as read from the header menu (`onActivityRead`) or from the menu of an entry (`onActivityEntryRead`, `activityReadIds`), updates do not fold and `onReply` answers a comment inside its thread. `activities` is what was loaded so far, and `onActivityLoadMore`, with `activityLoadingMore`, is the button after the last one that asks for more. In the lawsuit the court and the team share one activity, newest first and with no folded updates, whose title counts only what is new and whose header menu groups and sorts it, and a publication shows its whole text there, with what it can become (`onPublicationDecide`) in its menu; `publication` opens the same text in a `RecordDialog` that creates its deadline. In the two contact pages `summary` is the first item of the sidebar, over the address: it takes a card such as `CrmWidget8`, with the interactions, the closed contracts and what was billed, which the page does not repeat, and `tc96 add` installs `crm-widget-8` with them. The page of a person takes a free text in `notes`, drawn by `RichTextEditor`, and lists the campaigns of the person, each with its result, in the sidebar; the company is a property chosen in a list, and `companyHref` adds a link icon after it to the page of the company. `tc96 add legal-1` also installs `record-single-legal-1`.
- f4bbdea: Three blocks draw the pages of a sale on `SingleShell`: `record-single-crm-2` (the company you sell to), `record-single-crm-3` (the person you sell to) and `record-single-crm-4` (the opportunity). Each one opens with who the record is and a menu for the whole record (`moreActions`), then the properties, what waits for the user and the activity, with `summary` first in the sidebar over the records it relates to, or before the activity when the page is narrower than 56rem. The opportunity shows its loss reason only when `outcome` is `lost`, and warns through `onNextStepAdd` when it is open and has no next step. The three take `notes`, a rich text under the properties, and `RecordGroupView` takes `chevron`. The company of `record-single-crm-3` is a property: its list changes it or creates one (`onCompanyCreate`), and a link icon opens its website (`companyHref`). A `searchable` `SelectProperty` and `RecordPropertyValue` take `onCreate`, a command under the list that receives the searched text. `crm-widget-9` is the card for that page: the stage of the opportunity in the pipeline, figures and a button that moves it to the next stage or wins it. `tc96 add` installs the card of each page with it.
- 998a8a6: `SingleShell` keeps 40px between the body and the sidebar, in place of 16px, and its container starts at 73.5rem so the body keeps its 42rem.

### Patch Changes

- 19674c8: A `dark` area inside a light page takes the dark palette of the active preset. `Widget` with `tone="inverted"` showed the Twincan colors under every other preset.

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
