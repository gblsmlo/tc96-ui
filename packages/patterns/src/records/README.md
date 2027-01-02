# Record patterns

- Status: verified
- Applies to: `RecordGroup`, `RecordPreview` and `RecordDialog` in `packages/patterns`, the blocks of `packages/blocks` that use them, and the apps that install `@tc96/ui`

How to choose and use the three patterns that show or edit one record. The props
are in the `core.ts` of each pattern, and the behavior is in its tests.

## Contents

- [Install](#install)
- [System prompt](#system-prompt)
- [Composition](#composition)

1. Which pattern to use
2. Pattern as a dependency, or block
3. Schema, or parts composed by hand
4. Where each layer uses them
5. Where a schema lives
6. RecordGroup
7. RecordPreview
8. RecordDialog
9. Texts, options and handlers
10. When the schema does not cover a case
11. The activity with a comment field
12. Decisions

## Install

The patterns come from the npm package. `tc96 add` installs only blocks and refuses
`record-group`, `record-preview`, `record-dialog` and `record-properties`.

| To | Run |
|---|---|
| use the four patterns | `bun add @tc96/ui` |
| prepare the repository for blocks, once | `npx @tc96/cli init` |
| see what a record block would write | `npx @tc96/cli add record-dialog-tasks-1 --dry-run` |
| read what a record block mounts, and its props | `npx @tc96/cli add record-dialog-tasks-1 --prompt` |
| install a record block | `npx @tc96/cli add record-dialog-tasks-1 --yes` |
| list the names of the blocks | `npx @tc96/cli --help` |

Every option is in [cli.md](../../../../docs/cli.md), and the prompts for any pattern or
block in [install-with-ai-agent.md](../../../../docs/install-with-ai-agent.md). Start with the
pattern and a schema: a block is for a record that is already close to yours.

## System prompt

For the instructions of an agent that builds screens of records in an app.

````text
You build screens that show or edit one record with the patterns of `@tc96/ui`.

Choose the pattern by what the person does:
- reads or edits values in place: `RecordGroupView`, with `defineRecordGroup`.
- looks at a record without leaving the list: `RecordPreviewView`, with `defineRecordPreview`.
- creates a record, or edits it and saves at the end: `RecordDialogForm`, with `defineRecordDialog`.
- reads the properties at the top of the page of a record: `RecordProperties`, with `defineRecordProperties`.

Install:
1. If `@tc96/ui` is missing, add it with the package manager of the repository. Check that `react`, `react-dom` and `@base-ui/react` are installed.
2. If the stylesheet does not import the CSS of the package, propose the change and wait.
3. Never run `tc96 add` for a pattern. For a block, run `--dry-run` first, then `--yes`. Never use `--overwrite` or `--force`.

Build:
1. Import from `@tc96/ui/web`. Never copy or edit a file of the package.
2. Write one schema per record, in the feature that owns it. A schema is data: labels, kinds of field, icons and options. It has no component, no function and no record.
3. Use one id per property in every schema of the same record: a due date is not `due` in one and `dueDate` in another.
4. Pass the data in `value` (in `RecordDialogForm`, `defaultValues` to create and `values` to edit) and the lists of the app in `options`. Save in the callbacks. The pattern never fetches or saves.
5. Before composing a part by hand, check that the schema does not cover the case.
6. Do not restyle a part with `className`: it only places the piece.
7. For an app that is not in English, use `LocaleProvider` at the root.

Finish: run the typecheck and the lint of the workspace, and report the files changed and any error. If a prop or a type does not exist, stop and say so. Do not invent one.
````

## Composition

What each pattern mounts, read as folders: what is inside a line is drawn by it. A name
with `()` is the schema it comes from.

```
records/
├── RecordGroupView                    defineRecordGroup()
│   └── RecordGroup                    the surface, the title and the count
│       ├── actions
│       │   ├── RecordGroupFilter      with filters or sortOptions
│       │   ├── RecordGroupAction      one command, or the add button
│       │   └── RecordGroupActionMenu  two or more
│       └── one of, by display
│           ├── fields
│           │   └── RecordGroupRow     a label and its value
│           │       └── RecordPropertyValue, DateProperty or StatusBadge
│           ├── list
│           │   ├── RecordGroupItem    an icon, a title, a badge, a text
│           │   ├── RecordGroupCollapsibleItem    an item with items
│           │   └── RecordGroupSubgroup           one per section
│           └── metrics
│               └── RecordGroupMetrics
│                   └── RecordGroupMetric
│
├── RecordPreviewView                  defineRecordPreview()
│   └── RecordPreview                  the sheet: title, commands, footer
│       └── RecordPreviewContent       alone, it is a panel of the page
│           ├── Tabs                   with display: 'tabs'
│           └── RecordPreviewBody
│               ├── RecordGroupView    one per section of kind group
│               └── slots              what the app passes, such as the activity
│
├── RecordDialogForm                   defineRecordDialog()
│   └── RecordDialog                   the dialog, the submit button, the error
│       ├── RecordDialogHeadline       title and description
│       ├── one of, by layout
│       │   ├── RecordDialogInlineShell    values in a line
│       │   ├── RecordDialogRowShell       RecordGroupRow per property
│       │   └── RecordDialogBarShell       values in a bar at the end
│       │       └── RecordPropertyValue
│       └── RecordDialogCreateMore     with createMore
│
└── RecordProperties                   defineRecordProperties()
    └── RecordGroupRow                 one per property
        └── RecordPropertyValue
```

- `RecordGroupRow` and `RecordPropertyValue` are the two pieces the patterns share: a fix
  in one reaches all of them.
- A page of a record is not here: it is a block that puts these patterns side by side.

## 1. Which pattern to use

| The person wants to | Pattern | Surface |
|---|---|---|
| read or edit values of a record in place | `RecordGroup` | a section of a page, a sidebar or a preview |
| look at a record without leaving the list | `RecordPreview` | a modal sheet on the right, made of groups; `RecordPreviewContent` puts the same groups in a panel that stays on the page |
| create a record, or edit it and save at the end | `RecordDialog` | a dialog with a form and a submit button |

- `RecordPreview` contains `RecordGroup`: each `group` section of its schema is a
  record group schema.
- `RecordDialog` has a schema of its own. It shares the property displays with
  `RecordGroup`, not the schema: a dialog has a draft, validation and steps.
- `RecordGroup` and `RecordPreview` report each change when it happens, through
  `onValueChange`. `RecordDialog` reports once, on submit, through `onCreate`.
- A confirmation before a destructive action is an `AlertDialog`, not a
  `RecordDialog`.

## 2. Pattern as a dependency, or block

The three patterns come from the npm package. The blocks built on them are
source that `tc96 add` copies ([blocks.md](../../../../docs/foundations/blocks.md), § 4).

| Situation | Use | Import |
|---|---|---|
| the app has its own fields for the record | the pattern, with a schema of the app | `@tc96/ui/web` |
| a ready record of the catalog fits, or is a good start | the block, with its schema | the installed copy |
| the block is installed and the app has another record | the same block, with a schema of the app in `schema` | both |

- Installing a block is not a step to use a pattern. `RecordPreview1`
  and `RecordPreview2` are thin wrappers that add default texts.
- `RecordGroup` and `RecordProperties` have no block: each was only a schema, and the
  app passes its own to `RecordGroupView` or `RecordProperties`. The ready schemas are in
  [RECORD_GROUP_SCHEMAS.md](RECORD_GROUP_SCHEMAS.md), to copy into the app, and the
  properties of a kind of record are in the story of its page (`Blocks/Records/Record Single`).
- One block serves many records. Another record is another schema, not another
  copy of the block.
- What to change first in an installed block is `BLOCK-16`: its props, then the
  schema it accepts, then, in a copied block, the file.

## 3. Schema, or parts composed by hand

Each pattern has two levels. Start with the schema.

| Pattern | From a schema | Parts to compose by hand |
|---|---|---|
| `RecordGroup` | `defineRecordGroup` and `RecordGroupView` | `RecordGroup`, `RecordGroupRow`, `RecordGroupItem`, `RecordGroupMetrics` |
| `RecordPreview` | `defineRecordPreview` and `RecordPreviewView`, or `RecordPreviewContent` without the sheet | `RecordPreview`, `RecordPreviewBody`, `RecordPreviewCover` |
| `RecordDialog` | `defineRecordDialog` and `RecordDialogForm` | `RecordDialog`, `RecordDialogHeadline`, the body shells, `useRecordDraft` |

A block of `records/` never composes a group or a dialog by hand (owner,
2026-12-29; the two exceptions are in ADR 0041). Compose by hand only when the content is not a list of values, such
as the chat history of `ChatConversation2`. § 10 lists what to try before that.

## 4. Where each layer uses them

| Layer | What it does with them | Example |
|---|---|---|
| Patterns | another pattern mounts the parts, with no domain | `RecordPreviewView` mounts `RecordGroupView`; `RecordDialogForm` mounts `RecordGroupRow`; the Kanban of `Collection` opens a `RecordDialog` for a sub-record; `FlowInspector` is a `RecordPreview` |
| Blocks | a block adds an entity: a schema, texts and mock data | `RecordPreview1`, `RecordDialogTasks1`; `SettingsCatalog4` opens a `RecordDialog` |
| App | the app adds its schemas, its data, permissions and saving | a feature folder with its own preview schema |

- Inside this repository, patterns and blocks import the file of the part
  (`@tc96/patterns/records/record-group/composition/…`), so a registry item ships what
  it uses. The CLI rewrites that path to `@tc96/ui/web` in the installed copy.
- An app imports from `@tc96/ui/web`.
- A block that needs something the pattern lacks takes it to the pattern
  (`BLOCK-15`).

## 5. Where a schema lives

A schema is data: labels, field kinds, icon names and fixed options. It holds no
component, no function and no record.

| Schema of | Lives in |
|---|---|
| a block | `<name>-schema-ui.ts` beside the block, or in the `shared` folder of its group or category (`BLOCK-19`) |
| an app | the feature that owns the record, such as `features/matters/config/matter-preview.ts` |
| a group that several records of an app repeat, such as ID and dates | one shared file of the app, used by each preview |

An app keeps its schemas out of the installed block folder, so that
`tc96 add --overwrite` replaces the block and leaves the schemas alone.

## 6. RecordGroup

`display` sets the shape of the group and of its `value`.

| `display` | Shows | `value` |
|---|---|---|
| `fields` | rows of label and value | an object by field id |
| `list` | items with icon, title, badge and text, in this order | an array of items |
| `metrics` | tiles with a number, a target and a progress | an object by metric id |

```tsx
import {
  defineRecordGroup,
  RecordGroupView,
  type RecordGroupValue,
} from '@tc96/ui/web'

export const matterGroupSchema = defineRecordGroup({
  display: 'fields',
  title: 'Properties',
  fields: [
    {
      id: 'phase',
      kind: 'select',
      label: 'Phase',
      icon: 'status',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'Closed', value: 'closed' },
      ],
    },
    { id: 'owner', kind: 'person', label: 'Owner', icon: 'person' },
    { id: 'dueAt', kind: 'date', label: 'Due date', icon: 'due' },
  ],
})

export type MatterGroupValue = RecordGroupValue<typeof matterGroupSchema>

export function MatterGroup({
  members,
  onChange,
  value,
}: {
  members: readonly { label: string; value: string }[]
  onChange?: (next: MatterGroupValue) => void
  value: MatterGroupValue
}) {
  return (
    <RecordGroupView
      onValueChange={onChange}
      options={{ owner: members }}
      schema={matterGroupSchema}
      value={value}
      variant="card"
    />
  )
}
```

- The item action icons `download`, `edit`, `pay` and `remove` need no `icons`
  prop.
- Thirteen schemas to start from are in
  [RECORD_GROUP_SCHEMAS.md](RECORD_GROUP_SCHEMAS.md).
- The filter sits in the header, before the add button. A schema brings it with
  `filters` or `sortOptions`; by hand, put a `RecordGroupFilter` in `actions`.
- The menu of a row (`…`) lists the `actions` of the schema, with
  `onItemAction`; by hand, put a `RecordGroupActionMenu` in `trailing`.
- A field with the value `null` shows as empty. A field missing from `value`
  has no row.
- A field takes the kinds `badge`, `date`, `dateTime`, `email`, `money`,
  `number`, `people`, `person`, `phone`, `schedule`, `select`, `tags`, `text`
  and `toggle`. A dialog and `defineRecordProperties` take the same, with
  `files` and without `badge` and `dateTime`.
- A badge, in a `badge` field or in a list item, takes a `label` and the `status`
  of `StatusBadge`: `default`, `plan`, `run`, `success`, `warning` or `error`.
  It takes no color.
- A `tags` field shows its choices as `chips`, as a `count`, or as a `summary`:
  the names in one button that opens the list. `valueIcon` replaces the tag icon
  (in a `select`, it shows when the chosen option has no icon),
  `exclusive: true` in an option makes it stand alone, and `allowEmpty: false`
  keeps the last choice.
- `money` is in cents, or `null`. `email` and `phone` hold one value, a string
  or `null`; the phone is in E.164 (`+5511987654321`).
- A `select` with a long list takes `searchable: true`.
- In a dialog and in `defineRecordProperties`, an `email` or a `phone` with
  `multiple: true` holds a list, and a `select` with `display: 'choices'` shows
  its options as buttons, for a question with a few answers.
- A `text` of a group with `multiline: true` shows the whole text under its
  label, with its line breaks. It is read-only.
- Without `onValueChange` the whole group is read-only. `readOnly` in a field
  locks that field.

## 7. RecordPreview

A preview schema stacks sections (`display: 'groups'`) or splits them into tabs
(`display: 'tabs'`). A section is a `group`, with a record group schema, or a
`slot`, a place for a node of the app. A slot hides while the record loads; with
`keepWhileLoading: true` it stays, for a node that draws its own loading state,
such as an `ActivityFeed`.

```tsx
import {
  defineRecordPreview,
  RecordPreviewView,
  type RecordPreviewValue,
} from '@tc96/ui/web'
import type { ReactNode } from 'react'
import { matterGroupSchema } from './matter-group'

export const matterPreviewSchema = defineRecordPreview({
  display: 'groups',
  sections: [
    { id: 'properties', kind: 'group', group: matterGroupSchema },
    { id: 'notes', kind: 'slot' },
  ],
})

export type MatterPreviewValue = RecordPreviewValue<typeof matterPreviewSchema>

export function MatterPreview({
  loading,
  members,
  notes,
  onChange,
  onClose,
  open,
  title,
  value,
}: {
  loading: boolean
  members: readonly { label: string; value: string }[]
  notes: ReactNode
  onChange: (next: MatterPreviewValue) => void
  onClose: () => void
  open: boolean
  title: string
  value: MatterPreviewValue | null
}) {
  return (
    <RecordPreviewView
      groups={{ properties: { options: { owner: members } } }}
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
      onValueChange={onChange}
      open={open}
      schema={matterPreviewSchema}
      slots={{ notes }}
      status={loading ? 'loading' : 'ready'}
      title={title}
      value={value}
    />
  )
}
```

- `value`, `groups` and `slots` are keyed by section id. The second argument of
  `onValueChange` names the group and the field that changed.
- The panel of `RecordPreview` paints `background`, not `popover`, so a card
  inside keeps the step it has on the page (owner, 2026-12-28; ADR 0035).
- `status` covers loading, error and not found. A `null` value with the status
  `ready` shows as not found.
- Decisions that stay in view, such as approve and reject, go in `footer`. Other
  commands go in `moreActions`, and opening the full page in `onExpand`.
- The group schema of a preview also works on the full page, in a
  `RecordGroupView`.

## 8. RecordDialog

A dialog schema has an optional `headline` (title and description), the
`properties`, the ones shown first in `defaults`, and the `texts`.

```tsx
import {
  defineRecordDialog,
  RecordDialogForm,
  type RecordDialogValue,
} from '@tc96/ui/web'

export const matterDialogSchema = defineRecordDialog({
  key: 'matters',
  headline: {
    title: { label: 'Matter name', placeholder: 'Untitled', required: true },
  },
  properties: [
    { id: 'owner', kind: 'person', label: 'Owner', icon: 'person' },
    { id: 'feeCents', kind: 'money', label: 'Fee', currency: 'USD' },
  ],
  defaults: ['owner', 'feeCents'],
  texts: {
    cancel: 'Cancel',
    saveFailed: 'Could not save the matter.',
    submit: 'Create matter',
    title: 'New matter',
  },
})

export type MatterDialogValue = RecordDialogValue<typeof matterDialogSchema>

export function MatterDialog({
  matter,
  members,
  onOpenChange,
  onSave,
  open,
}: {
  matter?: MatterDialogValue
  members: readonly { label: string; value: string }[]
  onOpenChange: (open: boolean) => void
  onSave: (values: MatterDialogValue) => Promise<void>
  open: boolean
}) {
  return (
    <RecordDialogForm
      defaultValues={matter}
      layout="row"
      onCreate={onSave}
      onOpenChange={onOpenChange}
      open={open}
      options={{ owner: members }}
      schema={matterDialogSchema}
      texts={
        matter ? { submit: 'Save changes', title: 'Edit matter' } : undefined
      }
    />
  )
}
```

- The popup of `RecordDialog` paints `background`, not `popover`, so a card
  inside keeps the step it has on the page (owner, 2026-12-28; ADR 0035).
- Creating and editing are the same dialog. To edit, pass the record in
  `defaultValues` and the other texts in `texts`; `onCreate` receives the values
  in both cases.
- When `onCreate` resolves, the dialog closes. When it rejects, the dialog stays
  open with the values and shows the message of the error, or `saveFailed` when
  the error has none.
- `layout` places the values: `inline` side by side, `row` one per line, `bar`
  between the headline and `children`.
- `groups` in the schema turns a long form into steps. A rule across fields goes
  in `validate`.
- A `searchable` select takes a new option with `onCreateOption`, by property id:
  it receives the searched text and returns the value of the option, which the
  form picks. The command is named by `displayLabels.select.create`.
- To add, change or remove properties of a block's dialog, extend its schema with
  `extendRecordDialog` and pass the result in `schema`.

## 9. Texts, options and handlers

| What | RecordGroup | RecordPreview | RecordDialog |
|---|---|---|---|
| name of the group, field or section | the schema | the schema of each group | the schema |
| texts around the content | `labels` | `labels`, and `groupLabels` for the groups | `texts` in the schema or in the prop |
| texts inside a value, such as a date picker | `displayLabels` | `displayLabels` | `displayLabels` |
| language of dates and numbers | `locale` | `locale` | `locale` |
| options from the server: people, tags, phases | `options`, by field | `groups.<section>.options` | `options`, by property |
| options of an item action | `options`, by action | `groups.<section>.options` | none |
| add, filter, view all, open an item | a handler of the view | a handler in `groups.<section>` | none |

- `RecordProperties` and its `record-properties-<subject>-1` blocks follow the
  columns above: the schema has the names, the order, the types and what each
  property allows (`copyable`, `link`, `hideEmpty`, `readOnly`), `displayLabels`
  the texts inside a value, and `labels` only the name of a value that loads.
- Options in the prop win over the options in the schema. Fixed options, such as
  a status, stay in the schema.
- In `labels`, the schema wins over the prop. In `texts`, the prop wins over the
  schema.
- An add, a view all or an item action appears when its handler is passed.
- `labels`, `displayLabels` and `locale` default to the language of
  `LocaleProvider`, and the vocabulary comes from it too
  ([migrate-to-package.md](../../../../docs/migrate-to-package.md#16-one-language-for-the-app)).
- None of the three fetches or saves. The app passes the data and handles the
  events.

## 10. When the schema does not cover a case

Take the first row that solves the case.

| Case | What to do |
|---|---|
| a field is locked for some records, by permission or state | build the schema in a function that receives the rights and sets `readOnly` |
| a field exists for some records | in a group, leave it out of `value`; in a dialog, use `visibleWhen` when another property decides it, or build the schema in a function when the app decides it |
| a list item has a checkbox, an avatar or work in progress | `checked`, `person` or `pending` in the item |
| an item action chooses one value, such as a status | `options` in the action, `actionValues` in the item |
| a list has parts with a title | `sections` in the schema, `section` in the item; `collapsible: false` in a section takes its chevron out |
| a list loads more, or ends with a message | `footer` in `RecordGroupView`; its button is `variant="secondary"` |
| files in a group | the group has no such kind: use a `slot` in a preview, or compose a `RecordGroupRow` with `FilesProperty` |
| a list item of a preview opens a route of the app's router | leave `href` out and navigate in `onItemOpen`; for a real link, mount a `RecordGroupView` with `renderLink` in a `slot` |
| a row no kind covers, such as a number checked against a court | a `slot`: `{ kind: 'slot', id, label }` in the fields of a group, `slots` in the schema of a dialog, and the node in the `slots` prop |
| a dialog shows titled groups on one screen | `sections` in the schema, in place of `groups` |
| the app fills fields while the person types, such as a lookup | `values` and `onValuesChange` in `RecordDialogForm` |
| a message over the first field of a dialog | `notice` in `RecordDialogForm` |
| a list shows only part of its items | `count` in `RecordGroupView` |
| a button at the start of a dialog's footer, such as Back | `footerStart` in `RecordDialogForm` |
| content that is not a value, such as rich text or an upload | a `slot` in a preview, `children` in a dialog |
| a look or an option the pattern lacks | open an issue for the pattern; a `className` that restyles its parts breaks with the next version |

## 11. The activity with a comment field

The comments, the changes and the emails of a record are two patterns together:
`ActivityFeed`, which draws the entries, and `Composer`, the field of a comment and of
an answer. `Patterns/Activity/Compositions` shows the answers under each comment, and the
pages of `Blocks/Records/Record Single` show the field, the mentions and the filters.

### Build it

1. Define the activity with `defineActivity`: the texts, the connectors, the filters,
   the grouping and the sort.
2. Pass the `entries`, already filtered and sorted. The feed does neither:
   `onValueChange` gives the filters, the grouping and the sort chosen.
3. Put an `ActivityComposer` with a `Composer` in `composer`, and the field of an answer
   in `renderReply`.

An entry has one of three kinds:

| `kind` | Shows | Main fields |
|---|---|---|
| `comment` | what a person wrote, with its answers in `replies` | `actor`, `body` |
| `action` | a change in the record, in one sentence | `actor`, `verb`, `subject`, `preposition`, `object` |
| `connector` | something from another system, such as an email | `connector` and `state`, ids of the schema, `verb`, `object`, `body` |

### In a preview

The schema keeps the place, and the `slots` of the preview fill it:

```ts
{
  id: 'activity',
  label: 'Activity',
  sections: [{ id: 'activity', keepWhileLoading: true, kind: 'slot' }],
}
```

## 12. Decisions

What the owner decided and the code alone does not explain. Changing one is a question
to the owner first.

| Where | Decision | Date |
|---|---|---|
| `RecordGroup` | the surface is the plain `Card`, as in `Widget`; a metric tile has no border, only the muted fill | 2026-12-27, 2026-10-20 |
| `RecordGroup` | the count sits after the title, in a `secondary` `Badge`, never in the color of a status | 2026-12-27 |
| `RecordGroup` | a button that shows more, such as "View history", is a `secondary` button in the footer | 2026-12-27 |
| `RecordGroup` | the badge comes before the text, in a field and in a list item | 2026-12-06, 2026-12-27 |
| `RecordGroup` | the badge of a row is a `StatusBadge`: a text and a `status`, never a color | 2026-12-27 |
| `RecordGroup` | the actions of an item are data, in the `actions` of the schema | 2026-12-06 |
| `RecordGroup` | a `schedule` field edits only the day and the times; repeat and reminders are fields of their own | 2026-12-06 |
| `RecordGroupSubgroup` | starts closed, and with `collapsible: false` has no trigger and stays open | 2026-12-29 |
| `RecordGroupCollapsibleItem` | is for a record that holds others, starts closed and shows no count of them | 2026-12-27 |
| `RecordPreview` | every group is a `card` by default, and `variant` changes all of them at once | 2026-12-06 |
| `RecordPreview` | the tabs are a `SegmentedControl` of full width, with equal shares | 2026-12-06 |
| `RecordProperties` | a property with `hideEmpty` has no row while it is empty; zero is a value | 2026-12-29 |
| `RecordDialog` | the values are `plain` in every dialog | 2026-12-31 |
| a group schema several records share | is imported from `records/shared/record-group/`, never copied | 2026-12-29 |
