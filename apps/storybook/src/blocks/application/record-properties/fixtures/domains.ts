import type { AgendaRecordPropertiesProps } from '@tc96/ui/blocks/application/record-properties/agenda'
import type { ContactsRecordPropertiesProps } from '@tc96/ui/blocks/application/record-properties/contacts'
import type { LeadsRecordPropertiesProps } from '@tc96/ui/blocks/application/record-properties/leads'
import type { LegalRecordPropertiesProps } from '@tc96/ui/blocks/application/record-properties/legal'
import type { NotesRecordPropertiesProps } from '@tc96/ui/blocks/application/record-properties/notes'
import type { ProjectsRecordPropertiesProps } from '@tc96/ui/blocks/application/record-properties/projects'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-property'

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

export const agendaRecordProperties = {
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
} satisfies AgendaRecordPropertiesProps

export const contactsRecordProperties = {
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
} satisfies ContactsRecordPropertiesProps

export const leadsRecordProperties = {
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
} satisfies LeadsRecordPropertiesProps

export const legalRecordProperties = {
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
} satisfies LegalRecordPropertiesProps

export const notesRecordProperties = {
  ariaLabel: 'Propriedades da nota',
  options: { owner: people, tags },
  value: {
    createdAt: '2026-12-01',
    owner: 'bruno',
    tags: ['internal'],
    updatedAt: '2026-12-05',
  },
} satisfies NotesRecordPropertiesProps

export const projectsRecordProperties = {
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
} satisfies ProjectsRecordPropertiesProps
