import { defineRecordPreview } from '@tc96/ui/patterns/record-preview/core'
import { detailsRecordGroupSchema } from '../../shared/record-group/fields/details-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { scheduleRecordGroupSchema } from '../../shared/record-group/fields/schedule-schema-ui'

export const documentDetailsRecordPreviewSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Documento', loading: 'Carregando documento' },
  sections: [
    { id: 'cover', kind: 'slot' },
    { group: detailsRecordGroupSchema, id: 'details', kind: 'group' },
    { group: scheduleRecordGroupSchema, id: 'schedule', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type DocumentDetailsRecordPreviewSchema =
  typeof documentDetailsRecordPreviewSchema
