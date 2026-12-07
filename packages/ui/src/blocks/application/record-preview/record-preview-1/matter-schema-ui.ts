import { defineRecordPreview } from '@tc96/ui/patterns/record-preview/core'
import { financeRecordGroupSchema as feesRecordGroupSchema } from '../../shared/record-group/fields/finance-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { lawsuitRecordGroupSchema } from '../../shared/record-group/fields/lawsuit-schema-ui'
import { matterRecordGroupSchema } from '../../shared/record-group/fields/matter-schema-ui'
import { partiesRecordGroupSchema } from '../../shared/record-group/fields/parties-schema-ui'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'

export const matterRecordPreviewSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Processo', loading: 'Carregando processo' },
  sections: [
    { group: matterRecordGroupSchema, id: 'properties', kind: 'group' },
    { group: partiesRecordGroupSchema, id: 'parties', kind: 'group' },
    { group: lawsuitRecordGroupSchema, id: 'lawsuit', kind: 'group' },
    { group: feesRecordGroupSchema, id: 'fees', kind: 'group' },
    { group: documentsRecordGroupSchema, id: 'documents', kind: 'group' },
    {
      collapsible: true,
      defaultOpen: false,
      group: infoRecordGroupSchema,
      id: 'info',
      kind: 'group',
    },
  ],
})

export type MatterRecordPreviewSchema = typeof matterRecordPreviewSchema
