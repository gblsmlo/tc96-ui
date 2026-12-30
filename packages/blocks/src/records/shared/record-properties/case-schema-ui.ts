import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'

const empty = emptyValueLabels.display

export const legalAreaProperty = {
  allowEmpty: true,
  icon: 'subject',
  id: 'area',
  kind: 'select',
  label: 'Practice area',
  placeholder: empty('Practice area'),
  searchable: true,
} as const

export const caseRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'client',
      id: 'client',
      kind: 'text',
      label: propertyLabels.client,
      readOnly: true,
    },
    {
      icon: 'person',
      id: 'otherParty',
      kind: 'text',
      label: 'Other party',
      placeholder: empty('Other party'),
      readOnly: true,
    },
    {
      icon: 'phase',
      id: 'phase',
      kind: 'select',
      label: propertyLabels.phase,
      placeholder: empty(propertyLabels.phase),
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
    legalAreaProperty,
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
      placeholder: empty(propertyLabels.tags),
    },
  ],
})
