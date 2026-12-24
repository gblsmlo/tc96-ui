import type { ArgTypes, Decorator } from '@storybook/react-vite'
import {
  DateProperty,
  PersonProperty,
  PropertyCollection,
  type PropertyVariant,
  SelectProperty,
  TagsProperty,
} from '@tc96/patterns'
import {
  enVocabularyLabels,
  propertyIcons,
} from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import { propertyLabels } from '../../../vocabulary/pt-br/vocabulary'
import { ptBRPropertyLabels } from '../properties-labels'
import {
  people,
  priorityOptions,
  statusOptions,
  tagOptions,
  type TaskItemId,
  taskItemIds,
} from './property-collection-data'

export interface PropertyCollectionControls {
  ariaLabel: string
  defaultVisible: TaskItemId[]
  empty: boolean
  error: boolean
  icons: boolean
  labelsTrigger: string
  loading: boolean
  onRetry?: () => void
  readOnly: boolean
  variant: PropertyVariant
}

export const propertyCollectionArgs: PropertyCollectionControls = {
  ariaLabel: 'Task properties',
  defaultVisible: ['status', 'priority', 'assignee', 'dueDate'],
  empty: false,
  error: false,
  icons: true,
  labelsTrigger: ptBRPropertyLabels.collection.trigger,
  loading: false,
  readOnly: false,
  variant: 'badge',
}

export const propertyCollectionArgTypes: Partial<
  ArgTypes<PropertyCollectionControls>
> = {
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `PropertyCollection`, which names its `fieldset`.',
  },
  defaultVisible: {
    control: 'check',
    description:
      'Sets `defaultVisible: true` on these catalog items; the row starts with them.',
    options: taskItemIds,
  },
  empty: {
    control: 'boolean',
    description:
      'Passes no value to every display, so each surface renders muted with its placeholder.',
  },
  error: {
    control: 'boolean',
    description:
      'The `error` of `PropertyCollection`: the values give way to `labels.error` in an alert and, with `onRetry`, a `labels.retry` button; the menu trigger leaves.',
  },
  icons: {
    control: 'boolean',
    description:
      'Gives each catalog item an `icon`, shown beside its label in the menu.',
  },
  labelsTrigger: {
    control: 'text',
    description:
      '`labels.trigger` of `PropertyCollection`: the accessible name of the menu trigger.',
  },
  loading: {
    control: 'boolean',
    description:
      'The `loading` of `PropertyCollection`: one skeleton per visible property, named by `labels.loading`, and no menu trigger. Wins over `error`.',
  },
  readOnly: {
    control: 'boolean',
    description:
      'The `readOnly` of `PropertyCollection`: removes the menu trigger; the displays stay editable.',
  },
  variant: {
    control: 'inline-radio',
    description:
      'The `variant` every display passes to its `PropertySurface`: `badge` fills it, `plain` does not.',
    options: ['badge', 'plain'],
  },
}

function TaskProperties({
  ariaLabel,
  defaultVisible,
  empty,
  error,
  icons,
  labelsTrigger,
  loading,
  onRetry,
  readOnly,
  variant,
}: Readonly<PropertyCollectionControls>) {
  const [status, setStatus] = useState<string | null>(
    empty ? null : 'in-progress',
  )
  const [priority, setPriority] = useState<string | null>(empty ? null : 'high')
  const [assignee, setAssignee] = useState<string | null>(
    empty ? null : 'person-2',
  )
  const [dueDate, setDueDate] = useState<string | null>(
    empty ? null : '2026-06-19T12:00:00.000Z',
  )
  const [tags, setTags] = useState<readonly string[]>(
    empty ? [] : ['documents'],
  )

  return (
    <PropertyCollection
      ariaLabel={ariaLabel}
      error={error}
      items={[
        {
          defaultVisible: defaultVisible.includes('status'),
          icon: icons ? propertyIcons.status : undefined,
          id: 'status',
          label: propertyLabels.status,
          render: () => (
            <SelectProperty
              ariaLabel="Status"
              onValueChange={setStatus}
              options={statusOptions}
              placeholder="Set status"
              value={status}
              variant={variant}
            />
          ),
        },
        {
          defaultVisible: defaultVisible.includes('priority'),
          icon: icons ? propertyIcons.priority : undefined,
          id: 'priority',
          label: enVocabularyLabels.property.priority,
          render: () => (
            <SelectProperty
              ariaLabel="Priority"
              onValueChange={setPriority}
              options={priorityOptions}
              placeholder="Set priority"
              value={priority}
              variant={variant}
            />
          ),
        },
        {
          defaultVisible: defaultVisible.includes('assignee'),
          icon: icons ? propertyIcons.person : undefined,
          id: 'assignee',
          label: 'Assignee',
          render: () => (
            <PersonProperty
              ariaLabel="Assignee"
              onValueChange={setAssignee}
              options={people}
              placeholder="Set assignee"
              value={assignee}
              variant={variant}
            />
          ),
        },
        {
          defaultVisible: defaultVisible.includes('dueDate'),
          icon: icons ? propertyIcons.date : undefined,
          id: 'dueDate',
          label: enVocabularyLabels.property.dueDate,
          render: () => (
            <DateProperty
              ariaLabel="Due date"
              locale="en-US"
              onValueChange={setDueDate}
              timeZone="UTC"
              value={dueDate}
              variant={variant}
              labels={ptBRPropertyLabels.date}
            />
          ),
        },
        {
          defaultVisible: defaultVisible.includes('tags'),
          icon: icons ? propertyIcons.tags : undefined,
          id: 'tags',
          label: propertyLabels.tags,
          render: () => (
            <TagsProperty
              ariaLabel="Tags"
              onValueChange={setTags}
              options={tagOptions}
              placeholder="Add tag"
              value={tags}
              variant={variant}
              labels={ptBRPropertyLabels.tags}
            />
          ),
        },
      ]}
      loading={loading}
      onRetry={onRetry}
      readOnly={readOnly}
      labels={{ ...ptBRPropertyLabels.collection, trigger: labelsTrigger }}
    />
  )
}

export function ComposedPropertyCollection(
  args: Readonly<PropertyCollectionControls>,
) {
  return (
    <TaskProperties
      key={`${args.defaultVisible.join()}:${args.empty}`}
      {...args}
    />
  )
}

export const PropertyCollectionCanvas: Decorator = (Story) => (
  <div className="flex min-h-96 items-start p-4">
    <Story />
  </div>
)
