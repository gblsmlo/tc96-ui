import { defineRecordPreview } from '@tc96/ui/patterns/record-preview/core'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { propertiesRecordGroupSchema } from '../../shared/record-group/fields/properties-schema-ui'
import { scheduleRecordGroupSchema } from '../../shared/record-group/fields/schedule-schema-ui'

export const taskRecordPreviewSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Tarefa', loading: 'Carregando tarefa' },
  sections: [
    { group: propertiesRecordGroupSchema, id: 'properties', kind: 'group' },
    { group: scheduleRecordGroupSchema, id: 'schedule', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type TaskRecordPreviewSchema = typeof taskRecordPreviewSchema
