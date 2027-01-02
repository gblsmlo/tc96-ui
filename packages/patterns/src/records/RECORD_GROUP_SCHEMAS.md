# Record group schemas

- Status: verified
- Applies to: apps that use `RecordGroup` from `@tc96/ui`

Sixteen schemas ready to copy into the app. Nothing is installed: copy one,
change its fields, texts and options, and pass it to `RecordGroupView`. How a
schema works is in [README.md](README.md#6-recordgroup).

```tsx
import { RecordGroupView, type RecordGroupValue } from '@tc96/ui/web'
import { detailsGroupSchema } from './details-group-schema'

export function DetailsGroup({
  value,
}: {
  value: RecordGroupValue<typeof detailsGroupSchema>
}) {
  return <RecordGroupView schema={detailsGroupSchema} value={value} />
}
```

- A file with a schema goes in the feature that owns the record.
- The labels of statuses, priorities and properties come from the vocabulary, in
  English. For Portuguese, read them from `ptBR.vocabulary` of
  `@tc96/ui/locales/pt-BR`.
- The action icons `download`, `edit`, `pay` and `remove` come with
  `RecordGroupView`. Any other name goes in its `icons` prop.
- An item action shows only with `onItemAction` and the add button only with
  `onAdd`. The filter shows when the schema has `filters` or `sortOptions`: pass
  `filterValues` and `onFilterValuesChange`, `sortValue` and `onSortChange`, and
  filter the list in the app.

## Contents

1. Fields
2. List
3. Metrics
4. Properties at the top of a page

## 1. Fields

`display: 'fields'`: rows of label and value.

### More information about a person

```ts
import {
  defineRecordGroup,
  emptyValueLabels,
  propertyLabels,
} from '@tc96/ui/web'

const empty = emptyValueLabels.display

export const detailsGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'date',
      id: 'birthDate',
      kind: 'date',
      label: 'Birth date',
      placeholder: empty('Birth date'),
    },
    {
      copyable: true,
      icon: 'type',
      id: 'cpf',
      kind: 'text',
      label: 'CPF',
      placeholder: 'No CPF',
    },
    {
      icon: 'case',
      id: 'occupation',
      kind: 'text',
      label: 'Occupation',
      placeholder: empty('Occupation'),
    },
    {
      icon: 'link',
      id: 'source',
      kind: 'select',
      label: 'Source',
      placeholder: empty('Source'),
      options: [
        { label: 'Instagram', value: 'instagram' },
        { label: 'Referral', value: 'referral' },
        { label: 'Google', value: 'google' },
      ],
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
  ],
  labels: {
    empty: 'No information yet',
    loading: 'Loading information',
  },
  title: 'More information',
})
```

### Properties of a task

```ts
import {
  defineRecordGroup,
  emptyValueLabels,
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/ui/web'

const empty = emptyValueLabels.display

export const propertiesGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      placeholder: empty(propertyLabels.status),
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: statusLabels.todo,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: statusLabels['in-progress'],
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: statusLabels.done,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: statusLabels.canceled,
          value: 'canceled',
        },
      ],
    },
    {
      id: 'priority',
      kind: 'select',
      label: propertyLabels.priority,
      placeholder: empty(propertyLabels.priority),
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: priorityLabels.urgent,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: priorityLabels.high,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: priorityLabels.medium,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: priorityLabels.low,
          value: 'low',
        },
      ],
    },
    {
      id: 'type',
      kind: 'select',
      label: propertyLabels.type,
      placeholder: empty(propertyLabels.type),
      options: [
        { label: 'Internal activity', value: 'internal' },
        { label: 'Meeting', value: 'meeting' },
        { label: 'Call', value: 'call' },
      ],
    },
    {
      countLabel: { one: '{count} tag', other: '{count} tags' },
      display: 'count',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
      placeholder: empty(propertyLabels.tags),
      options: [
        { label: 'Campaign', value: 'campaign' },
        { label: 'Proposal', value: 'proposal' },
        { label: 'Urgent', value: 'urgent' },
      ],
    },
    {
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
    {
      allowEmpty: false,
      display: 'summary',
      id: 'visibility',
      kind: 'tags',
      label: propertyLabels.visibility,
      placeholder: empty(propertyLabels.visibility),
      options: [
        { exclusive: true, icon: 'public', label: 'Public', value: 'public' },
        {
          exclusive: true,
          icon: 'private',
          label: 'Private',
          value: 'private',
        },
        { icon: 'person', label: propertyLabels.owner, value: 'owner' },
        { icon: 'meeting', label: 'Team', value: 'team' },
        { icon: 'visibility', label: 'Followers', value: 'followers' },
      ],
      valueIcon: 'visibility',
    },
  ],
  labels: { loading: 'Loading properties' },
  title: 'Properties',
})
```

### Schedule of a task

```ts
import {
  defineRecordGroup,
  emptyValueLabels,
  propertyLabels,
} from '@tc96/ui/web'

const empty = emptyValueLabels.display

export const scheduleGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { id: 'start', kind: 'schedule', label: propertyLabels.start },
    {
      id: 'due',
      kind: 'date',
      label: propertyLabels.due,
      placeholder: empty(propertyLabels.due),
    },
    {
      id: 'repeat',
      kind: 'select',
      label: 'Repeat',
      placeholder: empty('Repeat'),
      options: [
        { label: 'Does not repeat', value: 'none' },
        { label: 'Every day', value: 'daily' },
        { label: 'Every week', value: 'weekly' },
        { label: 'Every month', value: 'monthly' },
      ],
      valueIcon: 'repeat',
    },
    {
      countLabel: { one: '{count} reminder', other: '{count} reminders' },
      display: 'count',
      id: 'reminders',
      kind: 'tags',
      label: 'Reminders',
      placeholder: empty('Reminders'),
      options: [
        { label: '10 minutes before', value: '10' },
        { label: '30 minutes before', value: '30' },
        { label: '1 hour before', value: '60' },
        { label: '1 day before', value: '1440' },
      ],
      valueIcon: 'reminders',
    },
  ],
  labels: { loading: 'Loading schedule' },
  title: 'Calendar',
})
```

### Record: ID, dates and author

```ts
import { defineRecordGroup, propertyLabels } from '@tc96/ui/web'

export const infoGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      copyable: true,
      id: 'id',
      kind: 'text',
      label: propertyLabels.id,
      readOnly: true,
    },
    { id: 'createdAt', kind: 'dateTime', label: propertyLabels.createdAt },
    { id: 'updatedAt', kind: 'dateTime', label: 'Updated' },
    { id: 'createdBy', kind: 'person', label: 'Created by', readOnly: true },
  ],
  labels: { loading: 'Loading record' },
  title: 'Record',
})
```

### Fees

```ts
import { defineRecordGroup, propertyLabels } from '@tc96/ui/web'

export const feesGroupSchema = defineRecordGroup({
  align: 'between',
  display: 'fields',
  fields: [
    { id: 'contracted', kind: 'text', label: 'Contracted' },
    { id: 'received', kind: 'text', label: 'Received' },
    { id: 'receivable', kind: 'text', label: 'Receivable' },
    { id: 'standing', kind: 'badge', label: propertyLabels.status },
  ],
  labels: { empty: 'No amounts yet', loading: 'Loading amounts' },
  title: 'Fees',
})
```

### Signals

```ts
import { defineRecordGroup, propertyLabels } from '@tc96/ui/web'

export const indicatorsGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { icon: 'status', id: 'risk', kind: 'badge', label: 'Risk' },
    { icon: 'due', id: 'sla', kind: 'badge', label: 'SLA' },
    { icon: 'phase', id: 'health', kind: 'badge', label: 'Health' },
    {
      icon: 'priority',
      id: 'priority',
      kind: 'badge',
      label: propertyLabels.priority,
    },
  ],
  labels: { empty: 'No signals yet', loading: 'Loading signals' },
  title: 'Signals',
})
```

### Stage of a lead

```ts
import {
  defineRecordGroup,
  emptyValueLabels,
  priorityLabels,
} from '@tc96/ui/web'

const empty = emptyValueLabels.display

export const leadStageGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'category',
      id: 'interest',
      kind: 'select',
      label: 'Interest',
      placeholder: empty('Interest'),
      options: [
        { label: 'Bank contract review', value: 'banking' },
        { label: 'Family', value: 'family' },
        { label: 'Labor', value: 'labor' },
      ],
    },
    {
      icon: 'priority',
      id: 'urgency',
      kind: 'select',
      label: 'Urgency',
      placeholder: empty('Urgency'),
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: priorityLabels.urgent,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: priorityLabels.high,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: priorityLabels.medium,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: priorityLabels.low,
          value: 'low',
        },
      ],
    },
  ],
  labels: { empty: 'No stage data yet', loading: 'Loading stage' },
  title: 'New Lead',
})
```

## 2. List

`display: 'list'`: one item per row.

### Activity

```ts
import { defineRecordGroup, propertyLabels } from '@tc96/ui/web'

export const activityGroupSchema = defineRecordGroup({
  display: 'list',
  filters: [
    {
      allLabel: 'All',
      id: 'kind',
      label: propertyLabels.type,
      options: [
        { label: 'Creation', value: 'create' },
        { label: 'Change', value: 'update' },
        { label: 'Automation', value: 'automation' },
      ],
    },
  ],
  icon: 'phase',
  labels: {
    add: 'Log activity',
    empty: 'No activity yet',
    loading: 'Loading activity',
  },
  sortOptions: [
    { label: 'Newest', value: 'newest' },
    { label: 'Oldest', value: 'oldest' },
  ],
  title: 'Activity',
})
```

### Contact

```ts
import { defineRecordGroup } from '@tc96/ui/web'

export const contactGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'person',
  iconVariant: 'plain',
  labels: {
    add: 'New contact',
    empty: 'No contact yet',
    loading: 'Loading contact',
  },
  title: 'Contact',
})
```

### Associations

What a record relates to, with a subgroup for each kind.

```ts
import { defineRecordGroup } from '@tc96/ui/web'

export const associationsGroupSchema = defineRecordGroup({
  add: {
    items: [
      { icon: 'person', id: 'contact', label: 'Contact' },
      { icon: 'task', id: 'task', label: 'Task' },
      { icon: 'schedule', id: 'appointment', label: 'Appointment' },
    ],
  },
  display: 'list',
  icon: 'link',
  iconVariant: 'plain',
  labels: {
    add: 'New association',
    empty: 'No associations yet',
    loading: 'Loading associations',
  },
  sections: [
    { collapsible: false, count: false, id: 'contacts', label: 'Contacts' },
    { collapsible: false, count: false, id: 'tasks', label: 'Tasks' },
    {
      collapsible: false,
      count: false,
      id: 'appointments',
      label: 'Appointments',
    },
  ],
  title: 'Associations',
})
```

### Documents

```ts
import { defineRecordGroup, propertyLabels } from '@tc96/ui/web'

export const documentsGroupSchema = defineRecordGroup({
  actions: [{ icon: 'download', id: 'download', label: 'Download' }],
  add: {
    items: [
      { icon: 'contract', id: 'document', label: 'Document' },
      { icon: 'link', id: 'link', label: 'Link' },
    ],
  },
  display: 'list',
  filters: [
    {
      allLabel: 'All',
      id: 'type',
      label: propertyLabels.type,
      options: [
        { label: 'PDF', value: 'pdf' },
        { label: 'Image', value: 'image' },
        { label: 'Text', value: 'doc' },
      ],
    },
  ],
  icon: 'contract',
  labels: {
    add: 'New document',
    empty: 'No documents yet',
    loading: 'Loading documents',
  },
  title: 'Documents',
})
```

### Entries

```ts
import { defineRecordGroup, propertyLabels, stateLabels } from '@tc96/ui/web'

export const entriesGroupSchema = defineRecordGroup({
  actions: [
    { icon: 'pay', id: 'pay', label: 'Record payment' },
    { icon: 'edit', id: 'edit', label: 'Edit' },
    { destructive: true, icon: 'remove', id: 'remove', label: 'Delete' },
  ],
  display: 'list',
  filters: [
    {
      allLabel: 'All statuses',
      id: 'status',
      label: propertyLabels.status,
      options: [
        { label: 'Upcoming', value: 'pending' },
        { label: stateLabels.overdue, value: 'overdue' },
        { label: stateLabels.paid, value: 'paid' },
      ],
    },
  ],
  icon: 'amount',
  labels: {
    add: 'New entry',
    empty: 'No entries yet',
    loading: 'Loading entries',
  },
  title: 'Entries',
})
```

### Leads

```ts
import { defineRecordGroup, propertyLabels, stateLabels } from '@tc96/ui/web'

export const leadsGroupSchema = defineRecordGroup({
  display: 'list',
  filters: [
    {
      allLabel: 'All statuses',
      id: 'status',
      label: propertyLabels.status,
      options: [
        { label: stateLabels.open, value: 'open' },
        { label: stateLabels.won, value: 'won' },
        { label: stateLabels.lost, value: 'lost' },
      ],
    },
  ],
  icon: 'client',
  labels: {
    add: 'New lead',
    empty: 'No leads yet',
    loading: 'Loading leads',
  },
  sortOptions: [
    { label: 'Newest', value: 'recent' },
    { label: 'Name', value: 'name' },
  ],
  title: 'Leads',
})
```

### Actions

```ts
import { defineRecordGroup } from '@tc96/ui/web'

export const automationGroupSchema = defineRecordGroup({
  display: 'list',
  icon: 'link',
  labels: { empty: 'No actions yet', loading: 'Loading actions' },
  title: 'Actions',
})
```

## 3. Metrics

`display: 'metrics'`: tiles with a number, a target and a progress.

### Indicators

```ts
import { defineRecordGroup } from '@tc96/ui/web'

export const metricsGroupSchema = defineRecordGroup({
  display: 'metrics',
  metrics: [
    { icon: 'client', id: 'leads', label: 'Leads' },
    { icon: 'phase', id: 'conversion', label: 'Conversion' },
    { icon: 'status', id: 'success', label: 'Success' },
    { icon: 'amount', id: 'revenue', label: 'Revenue' },
  ],
  labels: {
    empty: 'No indicators yet',
    loading: 'Loading indicators',
  },
  title: 'Indicators',
})
```

## 4. Properties at the top of a page

`defineRecordProperties`, for `RecordProperties`. The ones of the other records are in
the story of each page, under `Blocks/Records/Record Single`.

### Properties of a project

```ts
import {
  defineRecordProperties,
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/ui/web'

const status = (value: keyof typeof statusLabels) => ({
  appearance: { kind: 'status', value } as const,
  label: statusLabels[value],
  value,
})
const priority = (value: keyof typeof priorityLabels) => ({
  appearance: { kind: 'priority', value } as const,
  label: priorityLabels[value],
  value,
})

export const projectPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: [
        status('backlog'),
        status('todo'),
        status('in-progress'),
        status('in-review'),
        status('done'),
      ],
    },
    {
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: propertyLabels.priority,
      options: [
        priority('urgent'),
        priority('high'),
        priority('medium'),
        priority('low'),
      ],
    },
    { icon: 'person', id: 'owner', kind: 'person', label: propertyLabels.owner },
    {
      display: 'stack',
      icon: 'meeting',
      id: 'members',
      kind: 'people',
      label: 'Members',
    },
    {
      calendarDay: true,
      icon: 'due',
      id: 'dueDate',
      kind: 'date',
      label: propertyLabels.dueDate,
    },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
    },
  ],
})
```
