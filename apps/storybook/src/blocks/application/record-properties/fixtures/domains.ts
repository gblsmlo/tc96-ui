import type { RecordPropertiesCalendar1Props } from '@tc96/blocks/application/record-properties/calendar/record-properties-calendar-1/record-properties-calendar-1'
import type { RecordPropertiesContacts1Props } from '@tc96/blocks/application/record-properties/contacts/record-properties-contacts-1/record-properties-contacts-1'
import type { RecordPropertiesLeads1Props } from '@tc96/blocks/application/record-properties/leads/record-properties-leads-1/record-properties-leads-1'
import type { RecordPropertiesLegal1Props } from '@tc96/blocks/application/record-properties/legal/record-properties-legal-1/record-properties-legal-1'
import type { RecordPropertiesNotes1Props } from '@tc96/blocks/application/record-properties/notes/record-properties-notes-1/record-properties-notes-1'
import type { RecordPropertiesProjects1Props } from '@tc96/blocks/application/record-properties/projects/record-properties-projects-1/record-properties-projects-1'
import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-property'

const people: readonly PersonPropertyOption[] = [
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
  { fallback: 'CM', label: 'Carla Mendes', value: 'carla' },
]

const tags: readonly PersonPropertyOption[] = [
  { label: 'Cliente', value: 'client' },
  { label: 'Interno', value: 'internal' },
  { label: 'Urgente', value: 'urgent' },
]

export const recordPropertiesCalendar1 = {
  ariaLabel: 'Propriedades do compromisso',
  options: { attendees: people, owner: people },
  value: {
    attendees: ['ana', 'bruno', 'carla'],
    date: '2026-12-10',
    kind: 'appointment',
    location: 'Sala 3, Av. Paulista 1000',
    modality: 'in-person',
    owner: 'ana',
  },
} satisfies RecordPropertiesCalendar1Props

export const recordPropertiesContacts1 = {
  ariaLabel: 'Propriedades do contato',
  options: { owner: people, tags },
  value: {
    company: 'Almeida & Filhos Ltda.',
    createdAt: '2026-11-18',
    email: 'joao.almeida@almeida.com.br',
    owner: 'bruno',
    phone: '+55 11 98765-4321',
    tags: ['client'],
  },
} satisfies RecordPropertiesContacts1Props

export const recordPropertiesLeads1 = {
  ariaLabel: 'Propriedades do lead',
  options: {
    owner: people,
    stage: [
      { label: 'Qualificação', value: 'qualification' },
      { label: 'Proposta', value: 'proposal' },
      { label: 'Negociação', value: 'negotiation' },
    ],
    tags,
  },
  value: {
    amount: 'R$ 48.000,00',
    createdAt: '2026-11-25',
    origin: 'referral',
    owner: 'carla',
    stage: 'proposal',
    status: 'open',
    tags: ['urgent'],
  },
} satisfies RecordPropertiesLeads1Props

export const recordPropertiesLegal1 = {
  ariaLabel: 'Propriedades do processo',
  options: {
    client: [{ fallback: 'JA', label: 'João Almeida', value: 'joao' }],
    owner: people,
    phase: [
      { label: 'Conhecimento', value: 'knowledge' },
      { label: 'Recursal', value: 'appeal' },
      { label: 'Execução', value: 'execution' },
    ],
    tags,
  },
  value: {
    client: 'joao',
    dueDate: '2026-12-15',
    lawsuit: '1001234-56.2026.8.26.0100',
    owner: 'ana',
    phase: 'knowledge',
    tags: ['client'],
  },
} satisfies RecordPropertiesLegal1Props

export const recordPropertiesNotes1 = {
  ariaLabel: 'Propriedades da nota',
  options: { owner: people, tags },
  value: {
    createdAt: '2026-12-01',
    owner: 'bruno',
    tags: ['internal'],
    updatedAt: '2026-12-05',
  },
} satisfies RecordPropertiesNotes1Props

export const recordPropertiesProjects1 = {
  ariaLabel: 'Propriedades do projeto',
  options: { members: people, owner: people, tags },
  value: {
    dueDate: '2027-01-31',
    members: ['ana', 'carla'],
    owner: 'ana',
    priority: 'high',
    status: 'in-progress',
    tags: ['client', 'urgent'],
  },
} satisfies RecordPropertiesProjects1Props
