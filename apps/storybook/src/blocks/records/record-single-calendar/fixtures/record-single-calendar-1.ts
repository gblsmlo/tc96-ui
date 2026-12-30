import type { RecordSingleCalendar1Props } from '@tc96/blocks/records/record-single'
import {
  bruno,
  marina,
  options,
  owners,
  recordGroupOptions,
} from '../../shared/record-single/record-single-data.ts'

export const appointmentActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const appointmentActivities: NonNullable<
  RecordSingleCalendar1Props['activities']
> = [
  {
    actor: bruno,
    at: '2026-11-18T12:30:00.000Z',
    body: 'Helena confirmou e vai entrar pelo celular.',
    id: 'confirmed',
    kind: 'comment',
  },
  {
    actor: marina,
    at: '2026-11-17T18:00:00.000Z',
    id: 'moved',
    kind: 'action',
    object: '20 de nov. às 14:00',
    preposition: 'para',
    subject: 'Data',
    verb: 'alterou',
  },
  {
    actor: marina,
    at: '2026-11-16T17:00:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou o compromisso',
  },
]

export const appointment = {
  description:
    'Explicar à cliente o que o banco respondeu e combinar quais extratos faltam.\nPedir que ela separe a fatura de outubro.',
  groupOptions: recordGroupOptions,
  groups: {
    documents: [
      {
        id: 'defense',
        text: '26/10/2026',
        title: 'Contestação do banco.pdf',
      },
    ],
    record: {
      createdAt: '2026-11-16T17:00:00.000Z',
      createdBy: 'marina',
      updatedAt: '2026-11-17T18:00:00.000Z',
    },
  },
  moreActions: [
    {
      destructive: true,
      icon: 'cancel',
      id: 'cancel',
      label: 'Cancelar compromisso',
    },
  ],
  properties: {
    attendees: ['marina', 'bruno'],
    availability: 'busy',
    calendar: 'appointments',
    canceledOn: null,
    endsOn: null,
    location: null,
    meetingUrl: 'https://meet.example.com/helena',
    modality: 'video',
    owner: 'marina',
    phone: '+551155550142',
    schedule: {
      allDay: false,
      endTime: '15:00',
      frequency: null,
      from: new Date(2026, 10, 20),
      reminders: ['30'],
      startTime: '14:00',
      until: null,
    },
    tags: ['Consumidor'],
  },
  propertyOptions: {
    attendees: owners,
    owner: owners,
    tags: options(['Consumidor', 'Banco']),
  },
  title: 'Reunião com Helena sobre a contestação',
} satisfies RecordSingleCalendar1Props
