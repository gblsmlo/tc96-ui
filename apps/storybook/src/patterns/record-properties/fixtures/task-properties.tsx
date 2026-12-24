import type { Decorator } from '@storybook/react-vite'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-property'
import { useEffect, useState } from 'react'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '../../../vocabulary/pt-br/vocabulary.ts'

export const taskPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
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
      ],
    },
    {
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: propertyLabels.priority,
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
      icon: 'type',
      id: 'type',
      kind: 'select',
      label: propertyLabels.type,
      options: [
        { label: 'Análise', value: 'analysis' },
        { label: 'Desenvolvimento', value: 'development' },
        { label: 'Revisão', value: 'review' },
      ],
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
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

export type TaskPropertiesValue = RecordPropertiesValue<
  typeof taskPropertiesSchema
>

export const taskPropertiesLabels = {
  loadingValue: (label: string) => `Carregando ${label}`,
}

export const taskDisplayLabels = {
  tags: {
    count: (count: number) => `${count} ${count === 1 ? 'Tag' : 'Tags'}`,
  },
}

const people: readonly PersonPropertyOption[] = [
  { fallback: 'M', label: 'Manager Acme', value: 'manager' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
]

const tags: readonly PersonPropertyOption[] = [
  { label: 'Cliente', value: 'client' },
  { label: 'Interno', value: 'internal' },
  { label: 'Urgente', value: 'urgent' },
]

export const taskPropertiesOptions = { owner: people, tags }

export const taskPropertiesValue: TaskPropertiesValue = {
  owner: 'manager',
  priority: 'high',
  status: 'in-progress',
  tags: ['client'],
  type: 'analysis',
}

export const RecordPropertiesCanvas: Decorator = (Story) => (
  <div className="w-150 max-w-full">
    <Story />
  </div>
)

export const recordPropertiesArgs = {
  ariaLabel: 'Propriedades da tarefa',
  displayLabels: taskDisplayLabels,
  labels: taskPropertiesLabels,
  options: taskPropertiesOptions,
  schema: taskPropertiesSchema,
  value: taskPropertiesValue,
}

const TASK_RESPONSE_MS = 800

export function useTaskProperties() {
  const [value, setValue] = useState<TaskPropertiesValue | null>(null)

  useEffect(() => {
    const response = setTimeout(
      () => setValue(taskPropertiesValue),
      TASK_RESPONSE_MS,
    )
    return () => clearTimeout(response)
  }, [])

  return {
    loading: value === null,
    onValueChange: (next: TaskPropertiesValue) => setValue(next),
    value: value ?? undefined,
  }
}
