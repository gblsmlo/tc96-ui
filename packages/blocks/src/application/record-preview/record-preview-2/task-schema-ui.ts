import { defineRecordPreview } from '@tc96/patterns/record-preview/core'
import { infoRecordGroupSchema } from '../shared/record-group/fields/info-schema-ui'
import { propertiesRecordGroupSchema } from '../shared/record-group/fields/properties-schema-ui'
import { scheduleRecordGroupSchema } from '../shared/record-group/fields/schedule-schema-ui'
import { activityRecordGroupSchema } from '../shared/record-group/list/activity-schema-ui'

export const recordPreview2TaskSchema = defineRecordPreview({
  display: 'tabs',
  labels: { fallbackTitle: 'Task', loading: 'Loading task' },
  tabs: [
    {
      icon: 'overview',
      id: 'overview',
      label: 'Overview',
      sections: [
        { group: propertiesRecordGroupSchema, id: 'properties', kind: 'group' },
        { group: scheduleRecordGroupSchema, id: 'schedule', kind: 'group' },
      ],
    },
    {
      icon: 'activity',
      id: 'activity',
      label: 'Activity',
      sections: [
        { group: activityRecordGroupSchema, id: 'activity', kind: 'group' },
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

export type RecordPreview2TaskSchema = typeof recordPreview2TaskSchema
