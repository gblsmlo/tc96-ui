import type { infoRecordGroupSchema } from '@tc96/blocks/records/record-preview/shared/record-group/fields/info-schema-ui'
import type { propertiesRecordGroupSchema } from '@tc96/blocks/records/record-preview/shared/record-group/fields/properties-schema-ui'
import type { scheduleRecordGroupSchema } from '@tc96/blocks/records/record-preview/shared/record-group/fields/schedule-schema-ui'
import type { RecordGroupValue } from '@tc96/patterns'

export const owners = [
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
]

export const propertiesValue: RecordGroupValue<
  typeof propertiesRecordGroupSchema
> = {
  owner: 'gabriel',
  priority: 'high',
  status: 'canceled',
  tags: ['campaign', 'proposal'],
  type: 'internal',
  visibility: ['owner', 'team'],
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
