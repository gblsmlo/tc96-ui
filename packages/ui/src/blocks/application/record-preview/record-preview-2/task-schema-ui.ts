import { defineRecordPreview } from '@tc96/ui/patterns/record-preview/core'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { propertiesRecordGroupSchema } from '../../shared/record-group/fields/properties-schema-ui'
import { scheduleRecordGroupSchema } from '../../shared/record-group/fields/schedule-schema-ui'
import { activityRecordGroupSchema } from '../../shared/record-group/list/activity-schema-ui'

export const taskRecordPreviewSchema = defineRecordPreview({
  display: 'tabs',
  labels: { fallbackTitle: 'Tarefa', loading: 'Carregando tarefa' },
  tabs: [
    {
      icon: 'overview',
      id: 'overview',
      label: 'Visão geral',
      sections: [
        { group: propertiesRecordGroupSchema, id: 'properties', kind: 'group' },
        { group: scheduleRecordGroupSchema, id: 'schedule', kind: 'group' },
      ],
    },
    {
      icon: 'activity',
      id: 'activity',
      label: 'Atividade',
      sections: [
        { group: activityRecordGroupSchema, id: 'activity', kind: 'group' },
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

export type TaskRecordPreviewSchema = typeof taskRecordPreviewSchema
