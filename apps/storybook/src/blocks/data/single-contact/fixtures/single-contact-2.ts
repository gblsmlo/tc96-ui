import {
  CalendarCheckIcon,
  FileTextIcon,
  HashIcon,
  ListChecksIcon,
  UserFocusIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import { recordSingleContact2Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
import {
  type ActivityEntry,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import {
  team,
  marina,
  bruno,
  addressSchema,
  recordSchema,
  contractIcon,
  relationshipAmounts,
} from './contact-page.tsx'

const groupTexts = recordSingleContact2Texts.groups
const propertyTexts = recordSingleContact2Texts.properties.properties

export const companyTitle = 'Padaria Exemplo Ltda.'

export const companySchema = defineRecordProperties({
  properties: [
    {
      id: 'taxId',
      copyable: true,
      icon: 'number',
      kind: 'text',
      label: propertyTexts.taxId.label,
    },
    {
      id: 'phone',
      copyable: true,
      icon: 'phone',
      kind: 'phone',
      label: propertyTexts.phone.label,
    },
    {
      id: 'email',
      copyable: true,
      icon: 'email',
      kind: 'email',
      label: propertyTexts.email.label,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
    },
    {
      id: 'tags',
      icon: 'tags',
      display: 'count',
      kind: 'tags',
      label: propertyTexts.tags.label,
    },
  ],
})

export const companyOptions = {
  owner: team,
  tags: [
    { label: 'Cliente', value: 'Cliente' },
    { label: 'Consultivo', value: 'Consultivo' },
  ],
}

export const companyProperties: RecordPropertiesValue<typeof companySchema> = {
  email: 'contato@padariaexemplo.com',
  owner: 'marina',
  phone: '+551155550170',
  tags: ['Cliente'],
  taxId: '00.000.000/0001-91',
}

export const companyLeadsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'lead',
  iconVariant: 'plain',
  labels: groupTexts.leads.labels,
  title: groupTexts.leads.title,
})

export const companyLeadsItems: readonly RecordGroupListItem[] = [
  {
    id: 'supplier',
    badge: { label: 'Em aberto', status: 'run' },
    text: '12/11/2026',
    title: 'Rescisão com fornecedor',
  },
]

export const companyAssociationsSchema = defineRecordGroup({
  add: {
    items: [
      {
        id: 'contact',
        icon: 'person',
        label: groupTexts.associations.add.items.contact.label,
      },
      {
        id: 'task',
        icon: 'task',
        label: groupTexts.associations.add.items.task.label,
      },
      {
        id: 'appointment',
        icon: 'schedule',
        label: groupTexts.associations.add.items.appointment.label,
      },
    ],
  },
  display: 'list',
  icon: 'link',
  iconVariant: 'plain',
  labels: groupTexts.associations.labels,
  sections: [
    {
      id: 'contacts',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.contacts.label,
    },
    {
      id: 'tasks',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.tasks.label,
    },
    {
      id: 'appointments',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.appointments.label,
    },
  ],
  title: groupTexts.associations.title,
})

export const companyAssociationsItems: readonly RecordGroupListItem[] = [
  {
    id: 'caio',
    badge: { label: 'Principal' },
    icon: 'person',
    section: 'contacts',
    text: 'Sócio',
    title: 'Caio Ferraz',
  },
  {
    id: 'livia',
    icon: 'person',
    section: 'contacts',
    text: 'Sócia',
    title: 'Lívia Andrade',
  },
]

export const companyAddressValue: RecordGroupValue<typeof addressSchema> = {
  city: 'São Paulo',
  number: '900',
  postalCode: '04500-000',
  state: 'SP',
  street: 'Avenida Exemplo',
}

export const companyDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'bylaws',
    text: '08/09/2026',
    title: 'Contrato social.pdf',
    tone: 'info',
  },
  { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf', tone: 'info' },
]

export const companyRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-09-01T12:00:00.000Z',
  updatedAt: '2026-11-18T12:50:00.000Z',
}

export const companyActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'supplier',
    actor: bruno,
    at: '2026-11-18T12:50:00.000Z',
    body: 'O Caio quer resolver a rescisão com o fornecedor ainda este mês.',
    kind: 'comment',
  },
  {
    id: 'termination',
    at: '2026-11-18T11:15:00.000Z',
    body: 'Bom dia! Segue o contrato com o fornecedor. Quais são os próximos passos?',
    connector: 'email',
    kind: 'connector',
    object: 'Contrato com o fornecedor, de Caio Ferraz',
    state: 'unanswered',
    verb: 'recebeu',
  },
  {
    id: 'partner',
    actor: marina,
    at: '2026-11-13T17:45:00.000Z',
    body: 'A nova sócia passa a responder pelos contratos a partir de dezembro.',
    kind: 'comment',
  },
  {
    id: 'lead',
    actor: marina,
    at: '2026-11-12T14:00:00.000Z',
    kind: 'action',
    object: 'Rescisão com fornecedor',
    verb: 'abriu o lead',
  },
  {
    id: 'person',
    actor: bruno,
    at: '2026-11-11T13:20:00.000Z',
    kind: 'action',
    subject: 'Lívia Andrade',
    verb: 'vinculou',
  },
]

export const companyNotes = [
  {
    children: [
      { text: 'Padaria de bairro com duas lojas. Os contratos passam ' },
      { bold: true, text: 'pelos dois sócios' },
      { text: '.' },
    ],
    type: 'p',
  },
]

export const companyIcons = {
  number: HashIcon,
  lead: UserFocusIcon,
  task: ListChecksIcon,
  document: FileTextIcon,
  answered: CalendarCheckIcon,
  overdue: WarningCircleIcon,
}

export const companyInteractions = [
  { calls: 1, label: '12/10', meetings: 1, messages: 3, tasks: 1 },
  { calls: 2, label: '19/10', meetings: 0, messages: 4, tasks: 2 },
  { calls: 1, label: '26/10', meetings: 0, messages: 2, tasks: 1 },
  { calls: 1, label: '02/11', meetings: 0, messages: 3, tasks: 1 },
  { calls: 0, label: '09/11', meetings: 1, messages: 2, tasks: 0 },
  { calls: 1, label: '16/11', meetings: 0, messages: 3, tasks: 2 },
]

export const companyDeals = [
  {
    id: 'advisory',
    amount: 8500,
    icon: contractIcon,
    label: 'Consultivo mensal 2026/018',
  },
  ...relationshipAmounts,
]
