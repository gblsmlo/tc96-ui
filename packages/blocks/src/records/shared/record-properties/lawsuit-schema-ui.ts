import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const lawsuitRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'person',
      id: 'plaintiff',
      kind: 'text',
      label: 'Plaintiff',
      readOnly: true,
    },
    {
      icon: 'person',
      id: 'defendant',
      kind: 'text',
      label: 'Defendant',
      readOnly: true,
    },
    {
      icon: 'phase',
      id: 'phase',
      kind: 'select',
      label: propertyLabels.phase,
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    {
      icon: 'contract',
      id: 'contract',
      kind: 'select',
      label: propertyLabels.contract,
    },
    {
      icon: 'tags',
      display: 'count',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
    },
  ],
})
