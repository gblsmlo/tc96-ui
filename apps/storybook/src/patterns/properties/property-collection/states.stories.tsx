import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import {
  DateProperty,
  PersonProperty,
  PropertyCollection,
  SelectProperty,
  TagsProperty,
} from '@tc96/patterns'
import { vocabulary as ptBRVocabularyLabels } from '@tc96/locales/pt-BR/vocabulary'
import {
  enVocabularyLabels,
  propertyIcons,
} from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  people,
  priorityOptions,
  statusOptions,
  tagOptions,
} from './property-collection-data'
import {
  PropertyCollectionCanvas,
  propertyCollectionControls,
} from './property-collection-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Task properties',
    items: [],
    labels: ptBRPropertyLabels.collection,
  },
  component: PropertyCollection,
  decorators: [PropertyCollectionCanvas],
  parameters: { controls: propertyCollectionControls },
  render: function Render(args) {
    const [status, setStatus] = useState<string | null>('in-progress')
    const [priority, setPriority] = useState<string | null>('high')
    const [assignee, setAssignee] = useState<string | null>('person-2')
    const [dueDate, setDueDate] = useState<string | null>(
      '2026-06-19T12:00:00.000Z',
    )
    const [tags, setTags] = useState<readonly string[]>(['documents'])

    return (
      <PropertyCollection
        {...args}
        items={[
          {
            defaultVisible: true,
            icon: propertyIcons.status,
            id: 'status',
            label: ptBRVocabularyLabels.property.status,
            render: () => (
              <SelectProperty
                ariaLabel="Status"
                onValueChange={setStatus}
                options={statusOptions}
                placeholder="Set status"
                value={status}
              />
            ),
          },
          {
            defaultVisible: true,
            icon: propertyIcons.priority,
            id: 'priority',
            label: enVocabularyLabels.property.priority,
            render: () => (
              <SelectProperty
                ariaLabel="Priority"
                onValueChange={setPriority}
                options={priorityOptions}
                placeholder="Set priority"
                value={priority}
              />
            ),
          },
          {
            defaultVisible: true,
            icon: propertyIcons.person,
            id: 'assignee',
            label: 'Assignee',
            render: () => (
              <PersonProperty
                ariaLabel="Assignee"
                onValueChange={setAssignee}
                options={people}
                placeholder="Set assignee"
                value={assignee}
              />
            ),
          },
          {
            defaultVisible: true,
            icon: propertyIcons.date,
            id: 'dueDate',
            label: enVocabularyLabels.property.dueDate,
            render: () => (
              <DateProperty
                ariaLabel="Due date"
                labels={ptBRPropertyLabels.date}
                locale="en-US"
                onValueChange={setDueDate}
                timeZone="UTC"
                value={dueDate}
              />
            ),
          },
          {
            icon: propertyIcons.tags,
            id: 'tags',
            label: ptBRVocabularyLabels.property.tags,
            render: () => (
              <TagsProperty
                ariaLabel="Tags"
                labels={ptBRPropertyLabels.tags}
                onValueChange={setTags}
                options={tagOptions}
                placeholder="Add tag"
                value={tags}
                variant="badge"
              />
            ),
          },
        ]}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PropertyCollection/States',
})

/** One skeleton for each visible property, and no menu. */
export const Loading = meta.story({ args: { loading: true } })

/** The error message and the retry button in place of the values. */
export const Failed = meta.story({ args: { error: true, onRetry: fn() } })

/** The menu leaves; each property keeps its own editing. */
export const ReadOnly = meta.story({ args: { readOnly: true } })
