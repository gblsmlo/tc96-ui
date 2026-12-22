import {
  emptyValueLabels,
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

const empty = emptyValueLabels.display

export const recordGroup1PropertiesSchema = defineRecordGroup({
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
        { label: 'Atividade interna', value: 'internal' },
        { label: 'Reunião', value: 'meeting' },
        { label: 'Ligação', value: 'call' },
      ],
    },
    {
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
      placeholder: empty(propertyLabels.tags),
      options: [
        { label: 'Campanha', value: 'campaign' },
        { label: 'Proposta', value: 'proposal' },
        { label: 'Urgente', value: 'urgent' },
      ],
    },
    {
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
    {
      id: 'visibility',
      kind: 'select',
      label: propertyLabels.visibility,
      placeholder: empty(propertyLabels.visibility),
      options: [
        { label: 'Criador e responsável', value: 'owners' },
        { label: 'Equipe', value: 'team' },
        { label: 'Todos', value: 'everyone' },
      ],
    },
  ],
  labels: { loading: 'Carregando propriedades' },
  title: 'Propriedades',
})

export type RecordGroup1PropertiesSchema = typeof recordGroup1PropertiesSchema
