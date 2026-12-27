import type { infoRecordGroupSchema } from '@tc96/blocks/records/record-preview/shared/record-group/fields/info-schema-ui'
import type { propertiesRecordGroupSchema } from '@tc96/blocks/records/record-preview/shared/record-group/fields/properties-schema-ui'
import type { scheduleRecordGroupSchema } from '@tc96/blocks/records/record-preview/shared/record-group/fields/schedule-schema-ui'
import type { activityRecordGroupSchema } from '@tc96/blocks/records/record-preview/shared/record-group/list/activity-schema-ui'
import type { RecordGroupValue } from '@tc96/patterns'

export const owners = [
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
]

export const activityValue: RecordGroupValue<typeof activityRecordGroupSchema> =
  [
    {
      id: 'company',
      text: 'há 1 mês',
      title: 'Gabriel Melo alterou Empresa para PayPal',
    },
    {
      badge: { label: 'Automação' },
      id: 'stage',
      text: 'há 1 mês',
      title: 'Etapa movida para Qualificado',
    },
    {
      icon: 'personAdd',
      id: 'created',
      text: 'há 1 mês',
      title: 'Ana Souza criou a pessoa',
    },
  ]

export const propertiesValue: RecordGroupValue<
  typeof propertiesRecordGroupSchema
> = {
  owner: 'gabriel',
  priority: 'high',
  status: 'canceled',
  tags: ['campaign'],
  type: 'internal',
  visibility: 'owners',
}

export const scheduleValue: RecordGroupValue<typeof scheduleRecordGroupSchema> =
  {
    due: '2026-11-30',
    reminders: ['10', '30', '60', '1440'],
    repeat: 'none',
    start: { day: '2026-11-30', endTime: '01:00', startTime: '00:00' },
  }

export const infoValue: RecordGroupValue<typeof infoRecordGroupSchema> = {
  createdAt: '2026-11-23T01:34:00.000Z',
  createdBy: 'gabriel',
  id: '16',
  updatedAt: '2026-12-05T15:23:00.000Z',
}
