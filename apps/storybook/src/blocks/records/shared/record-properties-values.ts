import type {
  RecordPropertiesCalendar1Props,
  RecordPropertiesDocuments1Props,
  RecordPropertiesProjects1Props,
} from '@tc96/blocks/records/record-properties'
import { owners } from './record-group/record-group-values.ts'

const tags = [
  { label: 'Cliente', value: 'client' },
  { label: 'Interno', value: 'internal' },
  { label: 'Urgente', value: 'urgent' },
]

export const calendarProperties = {
  options: { attendees: owners, owner: owners },
  value: {
    attendees: ['ana', 'gabriel'],
    date: '2026-12-10',
    kind: 'appointment',
    location: 'Sala 3, Av. Paulista 1000',
    modality: 'in-person',
    owner: 'ana',
  },
} satisfies RecordPropertiesCalendar1Props

export const documentProperties = {
  options: { owner: owners, tags },
  value: {
    createdAt: '2026-12-01',
    owner: 'gabriel',
    tags: ['internal'],
    updatedAt: '2026-12-05',
  },
} satisfies RecordPropertiesDocuments1Props

export const projectProperties = {
  options: { members: owners, owner: owners, tags },
  value: {
    dueDate: '2027-01-31',
    members: ['ana', 'gabriel'],
    owner: 'ana',
    priority: 'high',
    status: 'in-progress',
    tags: ['client', 'urgent'],
  },
} satisfies RecordPropertiesProjects1Props
