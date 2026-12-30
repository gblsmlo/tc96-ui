import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { stateSchemaOptions } from './options'

const empty = emptyValueLabels.display

export const agentRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: stateSchemaOptions(['idle', 'running', 'paused', 'failed']),
      readOnly: true,
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    {
      allowEmpty: true,
      icon: 'team',
      id: 'team',
      kind: 'select',
      label: propertyLabels.team,
      placeholder: empty(propertyLabels.team),
    },
    {
      icon: 'date',
      id: 'createdAt',
      kind: 'date',
      label: propertyLabels.createdAt,
      readOnly: true,
    },
  ],
})
