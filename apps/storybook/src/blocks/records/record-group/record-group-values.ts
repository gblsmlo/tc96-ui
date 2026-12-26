import type {
  recordGroup1DetailsSchema,
  recordGroup1InfoSchema,
  recordGroup1PropertiesSchema,
  recordGroup1ScheduleSchema,
} from '@tc96/blocks/records/record-group/record-group-1'
import type { recordGroup2ActivitySchema } from '@tc96/blocks/records/record-group/record-group-2'
import type { recordGroup3MetricsSchema } from '@tc96/blocks/records/record-group/record-group-3'
import type { RecordGroupValue } from '@tc96/patterns'

export const owners = [
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
]

export const detailsValue: RecordGroupValue<typeof recordGroup1DetailsSchema> =
  {
    birthDate: '1988-03-14T12:00:00.000Z',
    cpf: '123.456.789-09',
    occupation: null,
    owner: 'gabriel',
    source: 'referral',
  }

export const activityValue: RecordGroupValue<
  typeof recordGroup2ActivitySchema
> = [
  {
    id: 'company',
    text: 'há 1 mês',
    title: 'Gabriel Melo alterou Empresa para PayPal',
  },
  {
    badge: { label: 'Automação', tone: 'info' },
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

export const metricsValue: RecordGroupValue<typeof recordGroup3MetricsSchema> =
  {
    conversion: { value: '18,5%' },
    leads: { progress: 0.7, target: 'de 120 planejados', value: 84 },
    revenue: { value: 'R$ 42.000' },
    success: { progress: 0.62, target: 'meta de 70%', value: '62%' },
  }

export const propertiesValue: RecordGroupValue<
  typeof recordGroup1PropertiesSchema
> = {
  owner: 'gabriel',
  priority: 'high',
  status: 'canceled',
  tags: ['campaign'],
  type: 'internal',
  visibility: 'owners',
}

export const scheduleValue: RecordGroupValue<
  typeof recordGroup1ScheduleSchema
> = {
  due: '2026-11-30',
  reminders: ['10', '30', '60', '1440'],
  repeat: 'none',
  start: { day: '2026-11-30', endTime: '01:00', startTime: '00:00' },
}

export const infoValue: RecordGroupValue<typeof recordGroup1InfoSchema> = {
  createdAt: '2026-11-23T01:34:00.000Z',
  createdBy: 'gabriel',
  id: '16',
  updatedAt: '2026-12-05T15:23:00.000Z',
}
