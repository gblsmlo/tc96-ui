import {
  BuildingsIcon,
  CalendarCheckIcon,
  FileTextIcon,
  HashIcon,
  MegaphoneIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import { recordSingleContact1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
import {
  type ActivityEntry,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import {
  marina,
  bruno,
  addressSchema,
  recordSchema,
  contractIcon,
  relationshipAmounts,
} from './contact-page.tsx'

const groupTexts = recordSingleContact1Texts.groups
const propertyTexts = recordSingleContact1Texts.properties.properties

export const personTitle = 'Helena Siqueira'

export const personSchema = defineRecordProperties({
  properties: [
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
      id: 'company',
      allowEmpty: true,
      icon: 'company',
      kind: 'select',
      label: propertyTexts.company.label,
      placeholder: propertyTexts.company.placeholder,
      searchable: true,
    },
    {
      id: 'taxId',
      copyable: true,
      icon: 'number',
      kind: 'text',
      label: propertyTexts.taxId.label,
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

export const personOptions = {
  tags: [
    { label: 'Cliente', value: 'Cliente' },
    { label: 'Consumidor', value: 'Consumidor' },
  ],
}

export const personProperties: RecordPropertiesValue<typeof personSchema> = {
  company: 'colegio',
  email: 'helena@exemplo.com',
  phone: '+5511955550187',
  tags: ['Cliente'],
  taxId: '000.000.001-91',
}

export const personAddressValue: RecordGroupValue<typeof addressSchema> = {
  city: 'São Paulo',
  number: '120',
  postalCode: '04700-000',
  state: 'SP',
  street: 'Rua Exemplo',
}

export const personCampaignsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'campaign',
  iconVariant: 'plain',
  labels: groupTexts.campaigns.labels,
  title: groupTexts.campaigns.title,
})

export const personCampaignsItems: readonly RecordGroupListItem[] = [
  {
    id: 'card',
    badge: { label: 'Ganho', status: 'success' },
    text: '08/09/2026',
    title: 'Cobrança no cartão',
  },
  {
    id: 'pix',
    badge: { label: 'Ganho', status: 'success' },
    text: '14/10/2026',
    title: 'Golpe do Pix',
  },
  {
    id: 'interest',
    badge: { label: 'Perdido', status: 'error' },
    text: '03/11/2026',
    title: 'Juros abusivos',
  },
]

export const personDocumentsItems: readonly RecordGroupListItem[] = [
  { id: 'id', text: '08/09/2026', title: 'RG e CPF.pdf', tone: 'info' },
  { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf', tone: 'info' },
]

export const personRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-09-01T12:00:00.000Z',
  updatedAt: '2026-11-18T13:05:00.000Z',
}

export const personActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'call',
    actor: bruno,
    at: '2026-11-18T13:05:00.000Z',
    body: 'Liguei para falar da parcela. Ela paga até sexta.',
    kind: 'comment',
  },
  {
    id: 'installment',
    at: '2026-11-18T11:40:00.000Z',
    body: 'Oi, Marina. Atrasei a parcela deste mês. Posso pagar na sexta?',
    connector: 'email',
    kind: 'connector',
    object: 'Parcela de novembro, de Helena Siqueira',
    state: 'unanswered',
    verb: 'recebeu',
  },
  {
    id: 'statement',
    actor: marina,
    at: '2026-11-17T18:30:00.000Z',
    body: 'Pedi a ela os extratos de setembro a novembro.',
    kind: 'comment',
  },
  {
    id: 'phone',
    actor: bruno,
    at: '2026-11-12T13:02:00.000Z',
    kind: 'action',
    subject: 'Telefone',
    verb: 'alterou',
  },
  {
    id: 'address',
    actor: bruno,
    at: '2026-11-12T12:55:00.000Z',
    kind: 'action',
    subject: 'Endereço',
    verb: 'alterou',
  },
]

export const personNotes = [
  { children: [{ text: 'Quem é' }], type: 'h2' },
  {
    children: [
      { text: 'Professora aposentada, mora com a filha. Prefere falar ' },
      { bold: true, text: 'por WhatsApp, depois das 14h' },
      { text: '.' },
    ],
    type: 'p',
  },
  { children: [{ text: 'O que combinar na próxima conversa' }], type: 'h2' },
  {
    children: [
      {
        children: [
          { children: [{ text: 'Nova data da parcela vencida' }], type: 'lic' },
        ],
        type: 'li',
      },
      {
        children: [
          {
            children: [{ text: 'Extratos de setembro a novembro' }],
            type: 'lic',
          },
        ],
        type: 'li',
      },
    ],
    type: 'ul',
  },
]

export const personIcons = {
  company: BuildingsIcon,
  number: HashIcon,
  campaign: MegaphoneIcon,
  document: FileTextIcon,
  answered: CalendarCheckIcon,
  overdue: WarningCircleIcon,
}

export const personInteractions = [
  { calls: 1, label: '12/10', meetings: 0, messages: 2, tasks: 0 },
  { calls: 0, label: '19/10', meetings: 0, messages: 3, tasks: 1 },
  { calls: 1, label: '26/10', meetings: 0, messages: 4, tasks: 0 },
  { calls: 2, label: '02/11', meetings: 0, messages: 2, tasks: 1 },
  { calls: 1, label: '09/11', meetings: 1, messages: 3, tasks: 1 },
  { calls: 2, label: '16/11', meetings: 0, messages: 4, tasks: 2 },
]

export const personDeals = [
  {
    id: 'fees',
    amount: 8500,
    icon: contractIcon,
    label: 'Honorários 2026/031',
  },
  ...relationshipAmounts,
]

export const personCompanies = [
  {
    href: 'https://exemplo.com/colegio',
    label: 'Colégio Exemplo',
    value: 'colegio',
  },
  {
    href: 'https://exemplo.com/padaria',
    label: 'Padaria Exemplo Ltda.',
    value: 'padaria',
  },
  {
    href: 'https://exemplo.com/clinica',
    label: 'Clínica Exemplo',
    value: 'clinica',
  },
]
