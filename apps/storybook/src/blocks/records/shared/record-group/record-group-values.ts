import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import type { infoRecordGroupSchema } from '@tc96/blocks/records/shared/record-group/fields/info-schema-ui'
import type { propertiesRecordGroupSchema } from '@tc96/blocks/records/shared/record-group/fields/properties-schema-ui'
import type { scheduleRecordGroupSchema } from '@tc96/blocks/records/shared/record-group/fields/schedule-schema-ui'
import type { RecordGroupValue } from '@tc96/patterns'
import type { RecordGroupListItem } from '@tc96/patterns/record-group/core'

export const owners = [
  {
    imageUrl: avatarUrl('Gabriel Melo'),
    label: 'Gabriel Melo',
    value: 'gabriel',
  },
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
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

export const personDocuments: readonly RecordGroupListItem[] = [
  { id: 'id', text: '08/09/2026', title: 'RG e CPF.pdf' },
  { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf' },
]

export const mainContact: readonly RecordGroupListItem[] = [
  {
    href: '/pessoas/marta-vilela',
    id: 'marta-vilela',
    text: 'Diretora de operações',
    title: 'Marta Vilela',
  },
  {
    href: 'mailto:marta@exemplo.com.br',
    icon: 'email',
    id: 'email',
    title: 'marta@exemplo.com.br',
  },
  {
    href: 'tel:+551155550188',
    icon: 'phone',
    id: 'phone',
    title: '+55 11 5555 0188',
  },
]

export const leadAssociations: readonly RecordGroupListItem[] = [
  {
    id: 'joaquim',
    icon: 'person',
    section: 'contacts',
    text: 'Titular da conta',
    title: 'Joaquim Nogueira',
  },
  {
    icon: 'task',
    id: 'contest',
    section: 'tasks',
    text: '20/11/2026',
    title: 'Preparar a contestação do Pix',
  },
  {
    icon: 'task',
    id: 'fees',
    section: 'tasks',
    text: '24/11/2026',
    title: 'Enviar a proposta de honorários',
  },
  {
    icon: 'schedule',
    id: 'meeting',
    section: 'appointments',
    text: '23/11/2026, 10:00',
    title: 'Reunião com Joaquim',
  },
]
