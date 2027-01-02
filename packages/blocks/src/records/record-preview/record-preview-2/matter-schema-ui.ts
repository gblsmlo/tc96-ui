import { defineRecordPreview } from '@tc96/patterns/records/record-preview/core'
import { financeRecordGroupSchema as feesRecordGroupSchema } from '../../shared/record-group/fields/finance-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { lawsuitRecordGroupSchema } from '../../shared/record-group/fields/lawsuit-schema-ui'
import { matterRecordGroupSchema } from '../../shared/record-group/fields/matter-schema-ui'
import { partiesRecordGroupSchema } from '../../shared/record-group/fields/parties-schema-ui'
import { filteredDocumentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { financeRecordGroupSchema as entriesRecordGroupSchema } from '../../shared/record-group/list/finance-schema-ui'
import { metricsRecordGroupSchema } from '../../shared/record-group/metrics/metrics-schema-ui'

export const recordPreview2MatterSchema = defineRecordPreview({
  display: 'tabs',
  labels: { fallbackTitle: 'Lawsuit', loading: 'Loading lawsuit' },
  tabs: [
    {
      icon: 'summary',
      id: 'summary',
      label: 'Summary',
      sections: [
        { group: matterRecordGroupSchema, id: 'properties', kind: 'group' },
        { group: partiesRecordGroupSchema, id: 'parties', kind: 'group' },
        { group: lawsuitRecordGroupSchema, id: 'lawsuit', kind: 'group' },
      ],
    },
    {
      icon: 'finance',
      id: 'finance',
      label: 'Finance',
      sections: [
        { group: metricsRecordGroupSchema, id: 'metrics', kind: 'group' },
        { group: feesRecordGroupSchema, id: 'fees', kind: 'group' },
        { group: entriesRecordGroupSchema, id: 'entries', kind: 'group' },
      ],
    },
    {
      icon: 'documents',
      id: 'documents',
      label: 'Documents',
      sections: [
        {
          group: filteredDocumentsRecordGroupSchema,
          id: 'documents',
          kind: 'group',
        },
      ],
    },
    {
      icon: 'record',
      id: 'record',
      label: 'Record',
      sections: [{ group: infoRecordGroupSchema, id: 'info', kind: 'group' }],
    },
  ],
})

export type RecordPreview2MatterSchema = typeof recordPreview2MatterSchema
