# Migrate to the package

The ui components and the patterns are no longer copied into your repository. They are published in the npm package `@tc96/ui`, and `tc96 add` installs only blocks and themes. This page is for a repository that already has copies installed by an older `tc96 add`.

- [1. Install the package](#1-install-the-package)
- [2. Change the imports](#2-change-the-imports)
- [3. Add the CSS](#3-add-the-css)
- [4. Delete the copies](#4-delete-the-copies)
- [5. Customized files](#5-customized-files)
- [6. Renames](#6-renames)
- [7. Sizes and spacing](#7-sizes-and-spacing)
- [8. Blocks already installed](#8-blocks-already-installed)
- [9. components.json](#9-componentsjson)
- [10. Block names that changed](#10-block-names-that-changed)
- [11. Default locale](#11-default-locale)
- [12. Texts in English](#12-texts-in-english)
- [16. One language for the app](#16-one-language-for-the-app)
- [Checklist](#checklist)

For the package entries and the styles, see the [`@tc96/ui` README](../packages/ui/README.md).

## 1. Install the package

In the app or workspace package that imports the components:

```bash
bun add @tc96/ui
```

`@tc96/ui` has `react`, `react-dom` and `@base-ui/react` as peer dependencies. Bun and npm 7 or newer install them for you; with another package manager, add them yourself. Once `@tc96/ui` is published, this is the only install step; until then the command fails.

## 2. Change the imports

Every import of a ui component or a pattern becomes an import from `@tc96/ui/web`. That covers `@tc96/primitives/<x>`, `@tc96/patterns` and the local aliases your `components.json` named (for example `@acme/ui/button` or `@acme/patterns`).

```tsx
// before
import { Button } from '@acme/ui/button'
import { Dialog, DialogPopup } from '@acme/ui/dialog'
import { CollectionLayoutOutlet, TextProperty } from '@acme/patterns'

// after
import {
  Button,
  CollectionLayoutOutlet,
  Dialog,
  DialogPopup,
  TextProperty,
} from '@tc96/ui/web'
```

The aggregate keeps only what you import in a production bundle. If you prefer one import per module, use the subpaths:

```tsx
import { Button } from '@tc96/ui/web/primitives/button'
import { Collection } from '@tc96/ui/web/patterns/collection'
```

`cn` stays in your `utils` package; it is not part of `@tc96/ui/web`.

## 3. Add the CSS

With Tailwind v4, in the app stylesheet:

```css
@import "tailwindcss";
@import "@tc96/ui/web/theme.css";
@import "@tc96/ui/tokens.css";
```

Remove the `@source` lines that pointed at the folders you copied: `theme.css` already covers the package sources.

Without Tailwind, import the precompiled stylesheet once:

```ts
import '@tc96/ui/web/styles.css'
```

A theme installed with `tc96 add --theme` is your own CSS file and stays as it is.

## 4. Delete the copies

When nothing imports them any more, delete:

- the folders of the copied ui components and patterns (by default `packages/primitives/src` and `packages/patterns/src`);
- the generated `patterns/index.ts` barrel;
- the `ASSEMBLY.md` files that came with each pattern.

Search for what still imports them, replacing the aliases with yours:

```bash
rg "from '@acme/ui/|from '@acme/patterns'|from '@tc96/(primitives|patterns)"
```

Keep your `utils` package (`cn`), the helpers (`@tc96/core/helpers/*`) and the blocks: blocks still import them.

## 5. Customized files

There is no override of a package component. If you edited a copied file:

- move the change to a wrapper component in your app that renders the package component and adds your classes or props; or
- open an issue in the repository when the change belongs in the component for everyone.

## 6. Renames

| Before | Now |
| --- | --- |
| ui component `chat` | pattern `chat/conversation`: `@tc96/ui/web/patterns/chat/conversation` |
| pattern `calendar` | pattern `calendar-view`, component `CalendarView` |

The ui item `calendar` is the date picker primitive and has not changed.

## 7. Sizes and spacing

From `@tc96/ui` 0.4.0, size and inner space are props. The copies you had used classes or the `xs` size:

| Before | Now |
| --- | --- |
| `<Button size="xs">` | `<Button size="sm">` |
| `<Button size="icon-xs">` | `<Button size="icon-sm">` |
| `<PersonProperty avatarSize="xs">` | `<PersonProperty>` |
| `<Avatar className="size-6">` | `<Avatar size="sm">` |
| `<Avatar className="size-8">` | `<Avatar>` |
| `<Avatar className="size-10">` | `<Avatar size="lg">` |
| `<Avatar className="size-12">` | `<Avatar size="xl">` |
| `<CardPanel className="p-4">` | `<Card density="compact">` |
| `<CardPanel className="p-5">` | `<Card density="medium">` |
| `<Button variant="link" className="px-0">` | `<Button variant="link">` |

- `size` on `AvatarGroup` sets every avatar inside it that has no `size` of its own.
- `density` goes on the `Card` and changes its header, panel and footer together.
- Two `link` buttons side by side need a `gap`: the padding that kept them apart is gone.
- `Text size="xs"` and the `text-xs` class have not changed.

## 8. Blocks already installed

Blocks still live in your repository. A block installed by an older version imports the copied layers through your aliases. Either:

- reinstall it: `tc96 add <block> --diff` prints the changes, including the imports rewritten to `@tc96/ui/web`, and `tc96 add <block> --yes` keeps your files, `--overwrite` replaces them; or
- rewrite its imports by hand, as in step 2.

A fresh `tc96 add <block>` also adds `@tc96/ui` to the dependencies of the package that holds your blocks, unless it already declares it.

## 9. components.json

Point `ui`, `components` and `patterns` at the package. `tc96 init` writes this for a new repository; an existing file is kept, so edit it yourself:

```json
{
  "aliases": {
    "ui": "@tc96/ui/web",
    "components": "@tc96/ui/web",
    "patterns": "@tc96/ui/web",
    "utils": "@tc96/utils",
    "helpers": "@tc96/core/helpers",
    "blocks": "@tc96/blocks"
  }
}
```

`tc96 add button` and `tc96 add collection` are now refused with exit code 1 and a message that names the package.

## 10. Block names that changed

A block you already installed keeps working: nothing in your repository changes. `tc96 add` refuses the old name and answers with the new one.

| Old name | New name |
| --- | --- |
| `card-7` | `crm-widget-5` |
| `crm` | `crm-1`, `crm-2`, `crm-4` |
| `crm-3` | `crm-2` |
| `document-1` | `documents-1` |
| `document-2` | `documents-2` |
| `finance` | `finance-1`, `finance-2`, `finance-3`, `finance-4`, `finance-5` |
| `legal` | `legal-1`, `legal-2`, `legal-3`, `legal-4`, `legal-5`, `legal-6`, `legal-7` |
| `dashboard-7` | `finance-dashboard-1` |
| `list-3` | `finance-widget-6` |
| `list-6` | `finance-widget-7` |
| `record-dialog-3` | `record-dialog-leads-1` |
| `record-dialog-4` | `record-dialog-contacts-1` |
| `record-dialog-document-1` | `record-dialog-documents-1` |
| `record-dialog-document-2` | `record-dialog-documents-2` |
| `record-dialog-document-3` | `record-dialog-documents-3` |
| `record-dialog-legal` | `record-dialog-legal-1` |
| `record-dialog-task-1` | `record-dialog-tasks-1` |
| `record-properties-calendar` | `record-properties-calendar-1` |
| `record-properties-contacts` | `record-properties-contacts-1` |
| `record-properties-leads` | `record-properties-leads-1` |
| `record-properties-legal` | `record-properties-legal-1` |
| `record-properties-notes` | `record-properties-documents-1` |
| `record-properties-notes-1` | `record-properties-documents-1` |
| `record-properties-projects` | `record-properties-projects-1` |
| `rich-text-editor-3` | `editor-3` |
| `rich-text-editor-4` | `editor-4` |
| `rich-text-editor-5` | `editor-5` |
| `tasks` | `tasks-1`, `tasks-2` |
| `content-editor-3` | `editor-3` |
| `content-editor-4` | `editor-4` |
| `content-editor-5` | `editor-5` |
| `document-editor-3` | `editor-3` |
| `document-editor-4` | `editor-4` |
| `document-editor-5` | `editor-5` |
| `timeline-1` | `record-group-activity-1` |
| `timeline-4` | `record-group-activity-1` |
| `record-activity-1` | `record-group-activity-1` |
| `record-single-agents-1` | `record-single-agent-1` |
| `record-single-campaigns-1` | `record-single-campaign-1` |
| `record-single-contacts-1` | `record-single-contact-1` |
| `record-single-contacts-2` | `record-single-contact-2` |
| `record-single-tasks-1` | `record-single-task-1` |

- `card-*` and `list-*` were named after a layout. Four of them repeated another block and point to it: `card-2`, `card-4`, `list-3` and `list-4`. The texts and props of the new block are its own.
- `record-properties-contacts-1`, `-leads-1` and `-legal-1` have the properties of the page of the same record. Contact: `taxId` is new, `company` is a choice, and `owner` and `createdAt` left. Lead: `phone` is new, `amount` is money in cents, `origin` is `source`, and `status` and `createdAt` left. Legal: `plaintiff`, `defendant` and `contract` take the place of `lawsuit`, `client` and `dueDate`. To keep the old properties, pass them in `schema`. Installed copies do not change.
- `record-dialog-goals-1` and `-2`, `record-dialog-projects-1` (`record-dialog-7` before) and `-2`, and `record-dialog-tasks-2` (`record-dialog-task-2` before) left the catalog with no new name. Installed copies do not change.
- `record-dialog-leads-1`, `record-dialog-contacts-1`, `record-dialog-finance-8` and `record-dialog-finance-9` are built from a schema. The texts of the fields, their options and the buttons are in `schema` (`recordDialogLeads1Schema` and so on), not in `labels`. The lists of the app go in `options`, by property id: `people` is `options.ownerId`, `companies` and `roles` are `options.company` and `options.role`, and the `categories` of the expense are `options.categoryId`, each one an option with `label` and `value`. `titleAncestor` is a prop.
  - Lead: the values are the same.
  - Contact: `name` is `title`; `company`, `role`, `document` and `documentType` are `null` when empty. To let the person write a new company or job title, pass `onCreateOption`, which returns the value of the new option.
  - Expense: `shared` is `owner`, `mine` or `house`. The currency is in the title of the schema.
  - Expense and agreement: the save no longer returns `true` or `false`. Reject to keep the dialog open; its message shows.
- The group `associations` takes the place of `contact` and `related` in `record-single-crm-1`, and of `people` in `record-single-contact-2`: put each person in `groups.associations` with `section: 'contacts'`, beside the tasks (`tasks`) and the appointments (`appointments`). `onAdd` receives `associations` and the kind. Installed copies do not change.
- `record-activity-1` (`timeline-1` before) is `record-group-activity-1`, with comments, answers, filters and a comment field. `events` is `entries`, where an event is an entry of `kind: 'action'` with `at` in ISO 8601 in place of `time`. It has no attachments and no status per event: build those with `ActivityGroup` and `ActivityItem` of `@tc96/ui`. Installed copies do not change.
- `timeline-4` was the activity of `timeline-1` in a side panel: put `record-group-activity-1` in a `Sheet`. `onboarding-2` and `onboarding-3` were the steps of `onboarding-1` in a card and in a dialog.
- The dashboards take `lowerIsBetter` in each item of `kpis`, not `trend`, and their labels have `firstPage`, `lastPage` and `trend`, not `pageOf`.
- `modules-1` is `dashboard-4` on `Collection`, without the metric cards: put them above it, each one a `Widget` with `Amount` and `TrendIndicator`. A module has `startsOn`, `endsOn` and a fixed list of `status`, and its search, filter, order and page follow the contract of the other data blocks.
- Every data block pages with 10, 20 or 50 rows and starts at 20, except the blocks with a gallery (`agents-2`, `documents-1`, `documents-2`, `finance-8` and `finance-11`: 12, 24 and 48, from 12) and `revenue-2` (no pages). `crm-1`, `crm-2`, `inventory-1`, `legal-1` to `legal-7`, `revenue-1` and the `tasks` context of `projects` no longer take `pageSize`: read `state.pageSize` and fetch that many. A saved state with another size keeps it until the person picks one.
- `crm-1` is the people only, in a table. A record takes `company`, `jobTitle` and `linkedin`, and no longer `kind`, `stageId`, `ownerId`, `summary` or `relatedCounts`; the block takes only `tags`, not `stages` or `owners`. The board by stage, the People and Companies views, the Stage filter and the events `move`, `createRelated` and `viewRelated` left it: a sale moves through stages in `crm-2`. The types `Crm1PartsOptions`, `CrmContactsKind`, `CrmContactsRelated`, `CrmContactsRelatedKind`, `CrmContactsStage` and `CrmContactsVariant` and the list `crmContactsVariants` left with them. Its `key` is `crm-people`, not `crm-contacts`, so a saved state of the old list is not read by the new one.
- The companies of `crm-1` are in `crm-4`, a table with the website, owner, industry and address. Send there the records that had `kind: 'company'`, with `ownerId`, and pass `owners`, `sectors` and `tags`. The owner and the industry change in the row, as an `edit` of `ownerId` or `sectorId`, or for the selected companies, as the `owner` and `sector` actions.
- `crm-2` is the leads, `crm-3` before: `Crm3`, `crm3Definition` and `crm3Parts` are `Crm2`, `crm2Definition` and `crm2Parts`. A lead no longer takes `kind` and must take `company` and `closeDate`, both of which can be `null`: `contact` is only the main contact, so move the name of the company out of it. The columns `kind` and the texts `person` and `company` left. It has a table, between the board and the list, and a `close-date` sort, which the server must accept.
- The card of `crm-2` counts tasks, comments and notes. `relatedCounts` takes `note` in place of `document`, the events `createRelated` and `viewRelated` report `kind: 'note'`, and the texts `createDocument`, `documents` and `viewDocuments` are `createNote`, `notes` and `viewNotes`.
- To move data: split each contact by `kind`, the people to `crm-1` and the companies to `crm-4`, and fill `company` in each lead. An installed copy of these blocks does not change until you install it again.
- Every layout of a data block keeps its own grouping: a table with none has none again after the board. `state.groupBy` is the grouping of the layout on screen and `state.layoutGroupBy` keeps the others, so store both with the state.
- The search of the data blocks reports `search` on submit and when emptied, not on every keystroke.
- The page of one record is in the singular: `record-single-agents-1`, `-campaigns-1`, `-contacts-1`, `-contacts-2` and `-tasks-1` are `record-single-agent-1`, `-campaign-1`, `-contact-1`, `-contact-2` and `-task-1`. The component, its types, its labels and its schemas follow the name: `RecordSingleContacts1` is `RecordSingleContact1`. Nothing else changed.
- `content-editor-3` to `-5` (`document-editor-3` to `-5` before) are `editor-3` to `-5`, in Application. The component, its types and its folder follow the name: `ContentEditor3` is `Editor3`, in `application/editor/editor-3`. So do the texts: `contentEditor3Labels` is `editor3Labels`, in `@tc96/ui/locales/pt-BR/blocks/application`. Nothing else changed.
- `editor-4` has no replay button: `replay` left its labels and the `room` it takes. The room of `createLocalRoom` still has `replay()`.
- An item with several new names was one block with several screens. Install the ones you use.
- The component, its props type, the definition and the parts follow the new name: `Inventory`, `inventoryDefinition` and `inventoryParts` are `Inventory1`, `inventory1Definition` and `inventory1Parts` in `inventory-1`.
- The Auth blocks keep their names and move into the folder of their group: `auth/login-1` is `auth/login/login-1`.
- Every block is now installed at `<category>/<group>/<block>`: `flow/flow-1` is `application/flow/flow-1`, `settings/account/settings-account-1` is `settings/settings-account/settings-account-1` and `tasks/tasks-2` is `data/tasks/tasks-2`. The CLI does not move a copy you already have: install the block again, carry your edits over and delete the old folder.
- `app-shell-*`, `navbar-*`, `layout-*` and `single-shell-1` left the catalog with no new name. Build the frame of the app with the `app-shell` and `navbar` patterns.
- `empty-state-1`, `empty-state-2` and `empty-state-6` left the catalog with no new name. Build them with `StateSurface`: kind `empty` for the first and `no-result` for the second, with the buttons, links or suggested searches in `actions`, and one `StateSurface` per tab for the last. `empty-state-5` was a gallery of integrations: compose it as the story `SettingsIntegration6`. Installed copies do not change.
- `stats-1` to `stats-8` (`stats-finance` before) left the catalog with no new name. Build the row of numbers in a `Grid`, each one a `Widget` with `Amount` and `TrendIndicator` ([One widget surface](#14-one-widget-surface)). The story `FinanceSummary1` composes the four numbers of a finance dashboard. Installed copies do not change.
- `finance-widget-8` (Asset Value Widget) left the catalog with no new name: one value with its change is a stat, not a widget. Build it as a `Widget` with `Amount` and `TrendIndicator` ([One widget surface](#14-one-widget-surface)). The numbers `finance-widget-9` and `-10` keep their names. Installed copies do not change.
- `tasks-1` is now the tasks as a table and a board, and `tasks-2` as a list and a board. Both take the same props, show the sub-tasks of `subtasks` in every layout and have a toggle to complete each task in the table and the list; on the board, a task changes status by moving its card. The table that was in `tasks-2` is in `tasks-1`: `Tasks2`, `tasks2Definition` and `tasks2Parts` are `Tasks1`, `tasks1Definition` and `tasks1Parts` there. The list that was in `tasks-1` is in `tasks-2`. The view switcher has no icon. A stored state that names a layout the block no longer has starts from its default. Installed copies do not change.
- `tasks-3` (Unassigned Tasks) left the catalog with no new name. `tasks-1` and `tasks-2` show a task with no one on it, but not the people who could take it, nor the `propose` and `withdraw` events. Installed copies do not change.
- `record-group-1`, `record-group-2` and `record-group-3` left the catalog with no new name: use `RecordGroupView` of `@tc96/ui` with a schema. The schemas they brought are in [RECORD_GROUP_SCHEMAS.md](RECORD_GROUP_SCHEMAS.md), ready to copy, and the action icons `download`, `edit`, `pay` and `remove` come with the component. Two default texts differ: pass `labels={{ filters: 'Filtered by', viewAll: 'See all' }}` to keep the ones of the blocks. Installed copies do not change.
- `record-summary-1` (`card-1` before) left the catalog with no new name: use `RecordGroupView` of `@tc96/ui` with a `fields` schema, where a `badge` field shows the state and a `people` field the team. Installed copies do not change.
- `view-settings-1` to `view-settings-5` left the catalog with no new name: the display menu is the `ViewSettings` pattern of `@tc96/ui`. Build `-1`, `-2` and `-4` with `ViewSettingsMenu` and a schema (no `modes` for the first, an `icon` or `appearance` in each option for the last), `-3` with `ViewSettings` and `modeLayout="stacked"`, and `-5` with `ViewSettingsMenuButton` and `ViewSettingsRadioMenu`. `Patterns/ViewSettings/Layouts` in Storybook shows the last three. A data block on `Collection` already draws the menu from its definition. Installed copies do not change.

To move to a new name, install it next to the old folder, carry your edits over and delete the old folder.

## 11. Default locale

Dates, numbers and money are now written in `en-US` when no `locale` is passed. Before, they were written in `pt-BR`. An app in Portuguese passes its locale:

```tsx
<DateProperty locale="pt-BR" onValueChange={setDue} value={due} />
```

- The default currency is still `BRL`.
- An empty property of a `RecordDialogForm` shows "No status". Set `texts.emptyValue` in the schema (`'Sem {property}'`), or a `placeholder` in the property, and `texts.close` for the name of the close button.
- `locale` only formats. The language of the texts, and the default of `locale`, come from [`LocaleProvider`](#16-one-language-for-the-app).
- In Portuguese a card of a `Collection` is dragged by "Mover {label}"; before, the name was "Mover card {label}". A test that finds it by name changes.
- Installed copies of a block keep their own default, but the components they import from `@tc96/ui` change. Pass `locale` to them.

## 12. Texts in English

Every text a pattern or a block brings is in English. An app in another language passes one `Locale` to `LocaleProvider`, which covers every primitive and pattern ([One language for the app](#16-one-language-for-the-app)). What the provider does not cover:

| Where the text is | What to pass |
|---|---|
| one component that must say something else | its `labels` or text prop, which wins over the provider |
| a block with `labels` | `labels` |
| a data block built on `Collection` | `definition` for the columns, filters and actions |
| a block built on a schema (`RecordGroup`, `RecordPreview`, `RecordProperties`, `RecordDialog`) | `schema` |

- `statusLabels`, `priorityLabels`, `propertyLabels` and the other constants imported straight from the package are now in English.
- Installed copies of a block keep the texts they were installed with. The components they import from `@tc96/ui` change, so pass the texts to them.
- The constants of the blocks lost the suffix: `recordGroupLabelsPtBr` is `recordGroupLabels`, `recordPreviewLabelsPtBr` is `recordPreviewLabels`, `recordPropertiesLabelsPtBr` is `recordPropertiesLabels` and `recordPropertiesDisplayLabelsPtBr` is `recordPropertiesDisplayLabels`.

## 13. Widgets are blocks

The CRM, Finance, Gamification and Productivity widgets left `@tc96/ui`. Each one is now a block: install it, and import it from its own folder. `Widget`, `WidgetPeriodToggle`, `Amount`, `TrendIndicator` and `ProgressRing` stay in the package; the body content of the widgets ships with the blocks (section 14).

```bash
npx @tc96/cli add finance-widget-1
```

```tsx
import { FinanceWidget1 } from '@tc96/blocks/finance/widget/finance-widget-1'
```

| Before, from `@tc96/ui` | Now | Texts moved to `labels` |
| --- | --- | --- |
| `AssetStatWidget` | none since 2026-12-25: a `Widget` with `Amount` and `TrendIndicator` | none |
| `BalanceWidget` | `finance-widget-9` | `changeLabel` → `change`, `chartLabel` → `chart`, `trendLabels` → `trend` |
| `AssetList` and `AssetListItem` | `finance-widget-10`, with the rows in `assets` | none |
| `ActivityFeedWidget` | `crm-widget-1` | `emptyLabel` → `empty`, `listLabel` → `list` |
| `ContactWidget` | `crm-widget-2` | `activitiesLabel` → `activities`, `emptyLabel` → `empty`, `channelLabels` → `email`, `phone`, `whatsapp` |
| `DealsWidget` | `crm-widget-3` | `emptyLabel` → `empty`, `listLabel` → `list`; `ownerLabel` and the `icon` and `owner` of a deal are gone |
| `PipelineWidget` | `crm-widget-4` | `countLabel` → `count`, `listLabel` → `list`, `totalLabel` → `total` |
| `BudgetWidget` | `finance-widget-1` | `limitLabel` → `limit`, `spentLabel` → `spent` |
| `CashFlowWidget` | `finance-widget-2` | `chartLabel` → `chart`, `expensesLabel` → `expenses`, `incomeLabel` → `income`, `netLabel` → `net` |
| `InvoiceStatusWidget` | `finance-widget-3` | `countLabel` → `count`, `totalLabel` → `total` |
| `MarketShareWidget` | `finance-widget-4` | `trendLabels` → `trend` |
| `RiskScoreWidget` | `finance-widget-5` | `highLabel` → `high`, `lowLabel` → `low`, `meterLabel` → `meter` |
| `TransactionsWidget` | `finance-widget-6` | `emptyLabel` → `empty`, `listLabel` → `list` |
| `AchievementsWidget` | none since 2026-12-31: compose it | none |
| `LevelWidget` | none since 2026-12-31: compose it | none |
| `ProgressFooter` | none since 2026-12-31: compose it | none |
| `ProgressHud` | none since 2026-12-31: compose it | none |
| `QuestsWidget` | none since 2026-12-31: compose it | none |
| `StreakWidget` | none since 2026-12-31: compose it | none |
| `AgendaWidget` | none since 2026-12-31: compose it | none |
| `ProjectCardWidget` | none since 2026-12-31: compose it | none |
| `TaskProgressWidget` | none since 2026-12-31: compose it | none |
| `UpcomingEventWidget` | none since 2026-12-31: compose it | none |
| `WorldClockWidget` | none since 2026-12-31: compose it | none |

- Props with data keep their names. Texts are keys of `labels`; the keys you leave out stay in English.
- Every widget takes `pending`, `error` and `onRetry`. A widget with one record (`crm-widget-2`, `finance-widget-5`, `gamification-widget-2` to `-4`, `productivity-widget-4`) also shows its skeleton until the record arrives.
- A widget sets no width since 2026-12-25 (it was at least 320px wide, `min-w-80`): the column it sits in decides it.
- `ShareBar` and `XpMeter` ship with the blocks that draw them and are no longer exported by the package.
- `campaign-widget-1`, `campaign-widget-2`, `delivery-widget-1` and `delivery-widget-2` (`card-9` before) left the catalog: `tc96 add` refuses them. A copy you installed keeps working. To build one, compose `Widget`, `StatList`, `List` and `RecordGroupItem` of `@tc96/ui/web`, with the texts of `@tc96/ui/locales/pt-BR/blocks/widgets`.
- Every block of `gamification-widget`, `kpi-widget` (`list-1` before), `productivity-widget` (`-6` was `card-4` and `card-8`), `project-widget`, `revenue-widget` (`list-2` before) and `team-widget` (`card-3` before) left the catalog too, and `MetricPill` with them. A copy you installed keeps working. Their stories, under `Blocks/Widgets`, show how to compose each one, and their texts are in `@tc96/ui/locales/pt-BR/blocks/widgets`.
- `agents-summary-1`, `crm-summary-1`, `finance-summary-1`, `legal-summary-1`, `projects-summary-1` and `tasks-summary-1` left the catalog, and `defineSummary` with them. A copy you installed keeps working. Their stories, under `Blocks/Summary`, compose the row with `Grid`, `Widget`, `Amount` and `Collapsible`.
- The 48 `settings-*` blocks left the catalog. A copy you installed keeps working. Their stories, under `Blocks/Settings`, compose each screen with `SettingsSection`, `SettingsFields`, `SettingsRow` and `SettingsCollapsed`.
- Of the data blocks, those of Agents, Campaigns, Inbox, Inventory, Modules, Projects, Revenue, Runtimes, Support and Team left the catalog. A copy you installed keeps working. Their stories, under `Blocks/Data`, compose each screen with `Collection`: the definition, the cells and what the app does with the state.
- `hero-1`, `hero-2`, `blog-section-1` and `blog-section-2` left the catalog. A copy you installed keeps working. Their stories, under `Blocks/Marketing`, compose the section with `Container`, `Grid`, `Stack` and `Text`.
- `editor-1` and `editor-2` (`content-editor-1` and `-2`, `document-editor-1` and `-2`, `rich-text-editor-1` and `-2` before) left the catalog. A copy you installed keeps working. Their stories, under `Blocks/Application/Editor`, compose the page with the `rich-text-editor` pattern.
- `agent-teams-1`, `chat-conversation-1` (`ai-chat-1` and `chat-1` before) and `chat-conversation-2` left the catalog. A copy you installed keeps working. Their stories, under `Blocks/AI & Agents`, compose the conversation with `ChatConversation`, `Message` and `Composer`.
- `approval-1`, `changelog-1`, `customer-conversation-1` and `-2`, `jobs-1`, `onboarding-1`, `project-start-1`, `shortcuts-1` and `team-invite-1` left the catalog. A copy you installed keeps working. Their stories, under `Blocks/Application`, compose the screen with the patterns, such as `StateSurface` and the chat parts.
- The stories `CustomerConversation1` and `CustomerConversation2` are `Chat1` and `Chat2`, under `Blocks/Application/Chat`, since 2027-01-01. In `@tc96/ui/locales/pt-BR/blocks/application`, `customerConversation1Labels`, `customerConversation1Texts`, `customerConversation2Labels` and `customerConversation2Texts` are now `chat1Labels`, `chat1Texts`, `chat2Labels` and `chat2Texts`. The texts did not change.
- `Onboarding1` is another screen since 2026-12-31: one question at a time, in place of the steps beside a `Wizard`. Its texts, `onboarding1Labels` of `@tc96/ui/locales/pt-BR/blocks/application`, lose `errorTitle`, `finish`, `label`, `stepOf`, `steps` and `successDescription`, and `successTitle` is now a function that takes the name of the organization. If your copy of `onboarding-1` imports them, write its texts in your app; the `Wizard` pattern did not change.
- `agent-dashboard-1`, `crm-dashboard-1` (`dashboard-6` before), `fulfillment-dashboard-1` (`dashboard-1`), `legal-dashboard-1` (`dashboard-5`), `revenue-dashboard-1` (`dashboard-2`) and `team-dashboard-1` (`dashboard-3`) left the catalog. A copy you installed keeps working once the texts it imports from `@tc96/ui/locales` are in your app. `Dashboard1`, under `Blocks/Dashboards`, shows how to compose a dashboard with `PageFrame`, a summary and `Widget`.
- `CrmWidget4` takes `total`, the amount of the whole funnel, which it used to add up from the stages. To keep the same number, pass `stages.reduce((sum, stage) => sum + Math.max(0, stage.value), 0)`. The share of each stage, which only a screen reader heard, is gone.

## 14. One widget surface

`Widget` is the only surface of a widget, and `@tc96/ui/web/patterns/stats` is gone. Import from `@tc96/ui/web/patterns/widgets`.

| Before | Now |
| --- | --- |
| `WidgetShell`, `WidgetFrame` | `Widget` |
| `MetricWidget` | `Widget` with `Amount` and `TrendIndicator`; for a small chart, `Sparkline` from `@tc96/ui/web/patterns/charts` |
| `AvatarStack` | `AvatarGroup`, `Avatar` and `AvatarGroupCount` from `@tc96/ui/web/primitives/avatar` |

- `Widget` has `density="comfortable"` by default. `WidgetFrame` and `MetricWidget` had `medium`.
- `density` is the only scale. The `size` of `MetricWidget` is gone: size the value with the `density` of `Amount`.
- `ExpandableList` (with `WidgetExpandProps`), `StatList` (with `WidgetStat`) and `MetricPill` (with `MetricPillTone`) left `@tc96/ui`. They are body content, not part of the surface: they ship as source with the widget blocks that use them.
- `WidgetActivityEntries` stays in the package and lost `expand`: wrap it in `ExpandableList` to collapse the entries.
- `skeleton` is optional. `Widget` sets no width: its container decides it.
- From `MetricWidget`: `label` is `title`, or your own text named by `aria-labelledby` in a narrow column; `trailing` is `action`, which needs `title`, or `actions` for a menu; `change`, `changeFormat` and `trendLabels` are `value`, `format` and `labels` of `TrendIndicator`; `lowerIsBetter` goes on `TrendIndicator`.
- `WidgetPeriodToggle` now draws the `SegmentedControl`. It is still a group of buttons with `aria-pressed`, so a test that finds them by the `button` role does not change.

## 15. One status badge

The badge at the end of a row of `RecordGroup` and in a `badge` field is a `StatusBadge`. It takes `status`, not `tone` or a color, and `RecordStatusBadge` left `@tc96/ui`.

| Before | Now |
| --- | --- |
| `tone: 'danger'` in a badge | `status: 'error'` |
| `tone: 'info'` in a badge | `status: 'run'` for work in progress; no `status` for a text that is not a status |
| `tone: 'neutral'` in a badge | `status: 'default'`, or none |
| `tone: 'success'`, `tone: 'warning'` in a badge | `status: 'success'`, `status: 'warning'` |
| `<RecordStatusBadge color="var(--success-foreground)">` | `<StatusBadge status="success">` |

`Badge` lost the variants `error`, `info`, `success` and `warning`, and so did `badgeVariant` of a `DataGrid` column and `tone` of a `NavbarSwitcher` option:

| Before | Now |
| --- | --- |
| `<Badge variant="error">`, `"success"`, `"warning"` on a status | `<StatusBadge status="error">`, `"success"`, `"warning"` |
| `<Badge variant="info">` on a status | `<StatusBadge status="run">` for work in progress, `"plan"` before it starts |
| any of the four on a category or a tag | `<Badge variant="secondary">` or `"outline"` |
| `badgeVariant: 'success'` in the `meta` of a `DataGrid` column | `statusTypes: { paid: 'success', late: 'error' }`, one type per value |
| `<TrendIndicator variant="plain">` or `"badge"` | `<TrendIndicator>`: colored arrow and text, with no background |

Every status but `default` shows its icon. The `tone` of a list item stays: it colors the icon at the start of the row.

## 16. One language for the app

Put `LocaleProvider` once, at the root:

```tsx
import { ptBR } from '@tc96/ui/locales/pt-BR'
import { LocaleProvider } from '@tc96/ui/web/primitives/locale'

<LocaleProvider locale={ptBR}>{children}</LocaleProvider>
```

It gives every primitive and pattern its texts, the vocabulary, the calendar names and the tag that formats dates and numbers. Without it everything is in English and `en-US`. The languages are `en` and `pt-BR`; nothing detects the one of the visitor, your app chooses.

| Before | Now |
|---|---|
| `<Collection locale="pt-BR">` for the texts | `LocaleProvider`; `locale` only formats |
| `ptBRVocabularyLabels` from `@tc96/ui/core` | `ptBR.vocabulary` from `@tc96/ui/locales/pt-BR`, or `useVocabulary()` in a component |
| `ptBRPropertyLabels` from `@tc96/ui/web` | nothing to pass; `ptBR.patterns.properties` when you need the object |
| `calendarLocale` for Portuguese | nothing to pass; it stays for a calendar in another language |
| `resolveCollectionTexts(definition, 'pt-BR')`, `resolveConnectorState(schema, state, 'pt-BR')` | the last argument is a vocabulary: `ptBR.vocabulary` |
| your own copy of the Portuguese texts of a pattern | delete it, or pass only the texts you change |

- To change a text everywhere, pass your own object: `{ ...ptBR, primitives: { ...ptBR.primitives, close: 'Voltar' } }`. Keep it outside the render.
- `statusLabels`, `propertyLabels` and the other constants stay in English: a constant cannot follow the provider.
- `FlowCanvasLabels` has four new texts for screen readers: `edgeInstructions`, `stepInstructions`, `stepLockedInstructions` and `stepMoved`, and `ChecklistLabels` has `addSteps`.

### The texts of the blocks

A screen uses few blocks, so their texts stay out of the provider. Import them from the entry with the name of the block's, `@tc96/ui/web/blocks/data` with `@tc96/ui/locales/pt-BR/blocks/data`:

```tsx
import { withTexts } from '@tc96/ui/core'
import { login1Labels } from '@tc96/ui/locales/pt-BR/blocks/auth'
import { tasks1Texts } from '@tc96/ui/locales/pt-BR/blocks/data'
import { Login1 } from '@tc96/ui/web/blocks/auth'
import { Tasks1, tasks1Definition } from '@tc96/ui/web/blocks/data'

const definition = withTexts(tasks1Definition, tasks1Texts)

<Login1 labels={login1Labels} />
<Tasks1 definition={definition} {...props} />
```

| The block takes | The export |
|---|---|
| `labels` | `<block>Labels`: `login1Labels`, `crmWidget3Labels` |
| `definition`, `schema` or `schemas` | `<block>Texts`, for `withTexts`: `tasks1Texts`, `recordSingleCrm1Texts` |
| `displayLabels` of a dialog | `recordDialogCalendar1DisplayLabels`, `recordDialogTasks1DisplayLabels` and, for every finance dialog, `recordDialogFinanceDisplayLabels` |
| `labels` of a finance dialog, 1 to 7 | `recordDialogFinanceLabels` |

- `withTexts` finds each text by its key and each list item by `id` or `value`, never by the English text, so new English copy does not lose a translation. Run it on your own extension of a schema too: a key that your schema removed is ignored by the block.
- The currency of a money field is data: set it in your schema.
- The blocks that are only stories have their texts in `locales/pt-BR/blocks/application`, `marketing`, `settings`, `summary`, `ai-agents/chat-conversation` and `ai-agents/agent-teams`.

| Before | Now |
|---|---|
| `locale="pt-BR"` on each block | nothing: the tag comes from the provider |
| `errorDescription` and `retry` in the `labels` of each widget | optional; the provider has them |
| `titleAncestor` on a record dialog for another language | `texts.titleAncestor` of the schema, which `<block>Texts` translates; the prop still wins |
| `recordDialogNoteDisplayLabels`, `resolveRecordDialogNoteDisplayLabels` | gone: nothing to pass |
| `labels` typed as the whole `RecordSingleLabels` | add `notes` and `notesPlaceholder` |

## Checklist

- [ ] `@tc96/ui` is a dependency of every package that imports it
- [ ] `rg` finds no import of a copied ui component or pattern
- [ ] the copied folders, `patterns/index.ts` and the `ASSEMBLY.md` files are deleted
- [ ] the stylesheet imports `theme.css` and `tokens.css` (or `styles.css`), with no `@source` for the old folders
- [ ] `components.json` points `ui`, `components` and `patterns` at `@tc96/ui/web`
- [ ] no `xs` size is left on `Button`, `IconFrame` or `PersonProperty`, and no `Avatar` is sized by class
- [ ] an app that is not in English has `LocaleProvider` at the root, and passes its texts to the blocks
- [ ] no widget listed in [Widgets are blocks](#13-widgets-are-blocks) is imported from `@tc96/ui`
- [ ] the typecheck passes
