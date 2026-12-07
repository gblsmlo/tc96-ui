import { defineRecordPreview } from '@tc96/ui/patterns/record-preview/core'
import { financeRecordGroupSchema as feesRecordGroupSchema } from '../../shared/record-group/fields/finance-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { lawsuitRecordGroupSchema } from '../../shared/record-group/fields/lawsuit-schema-ui'
import { matterRecordGroupSchema } from '../../shared/record-group/fields/matter-schema-ui'
import { partiesRecordGroupSchema } from '../../shared/record-group/fields/parties-schema-ui'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { financeRecordGroupSchema as entriesRecordGroupSchema } from '../../shared/record-group/list/finance-schema-ui'
import { metricsRecordGroupSchema } from '../../shared/record-group/metrics/metrics-schema-ui'

export const matterRecordPreviewSchema = defineRecordPreview({
  display: 'tabs',
  labels: { fallbackTitle: 'Processo', loading: 'Carregando processo' },
  tabs: [
    {
      icon: 'summary',
      id: 'summary',
      label: 'Resumo',
      sections: [
        { group: matterRecordGroupSchema, id: 'properties', kind: 'group' },
        { group: partiesRecordGroupSchema, id: 'parties', kind: 'group' },
        { group: lawsuitRecordGroupSchema, id: 'lawsuit', kind: 'group' },
      ],
    },
    {
      icon: 'finance',
      id: 'finance',
      label: 'Financeiro',
      sections: [
        { group: metricsRecordGroupSchema, id: 'metrics', kind: 'group' },
        { group: feesRecordGroupSchema, id: 'fees', kind: 'group' },
        { group: entriesRecordGroupSchema, id: 'entries', kind: 'group' },
      ],
    },
    {
      icon: 'documents',
      id: 'documents',
      label: 'Documentos',
      sections: [
        { group: documentsRecordGroupSchema, id: 'documents', kind: 'group' },
      ],
    },
    {
      icon: 'record',
      id: 'record',
      label: 'Registro',
      sections: [{ group: infoRecordGroupSchema, id: 'info', kind: 'group' }],
    },
  ],
})

export type MatterRecordPreviewSchema = typeof matterRecordPreviewSchema
