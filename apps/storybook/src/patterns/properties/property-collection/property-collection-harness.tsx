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
import { propertyLabels } from '../../../config/vocabulary'
import { ptBRPropertyLabels } from '../properties-labels'
import {
  people,
  priorityOptions,
  statusOptions,
  tagOptions,
  type TaskItemId,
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
