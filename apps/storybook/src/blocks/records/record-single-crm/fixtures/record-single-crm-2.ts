import { CalendarCheckIcon, FileTextIcon } from '@phosphor-icons/react'
import { recordSingleCrm2Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-crm'
import {
  type ActivityEntry,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { team, marina, bruno, recordSchema } from './crm-page.ts'

const groupTexts = recordSingleCrm2Texts.groups
const propertyTexts = recordSingleCrm2Texts.properties.properties

export const companyTitle = 'Exemplo Alimentos'

export const companySubtitle = 'Indústria de alimentos · São Paulo, SP'

export const companySchema = defineRecordProperties({
  properties: [
    {
      id: 'website',
      copyable: true,
      icon: 'link',
      kind: 'text',
      label: propertyTexts.website.label,
      link: true,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
    },
    {
      id: 'annualRevenue',
      currency: 'BRL',
      icon: 'amount',
      kind: 'money',
      label: propertyTexts.annualRevenue.label,
    },
    {
      id: 'linkedin',
      copyable: true,
      icon: 'link',
      kind: 'text',
      label: propertyTexts.linkedin.label,
      link: true,
    },
  ],
})

export const companyOptions = { owner: team }

export const companyProperties: RecordPropertiesValue<typeof companySchema> = {
  annualRevenue: 1250000000,
  linkedin: 'linkedin.com/company/exemplo',
  owner: 'bruno',
  website: 'exemplo.com.br',
}

export const companyPeopleSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'person',
  iconVariant: 'plain',
  labels: groupTexts.people.labels,
  title: groupTexts.people.title,
})

export const companyPeopleItems: readonly RecordGroupListItem[] = [
  {
    id: 'marta-vilela',
    href: '/pessoas/marta-vilela',
    person: { name: 'Marta Vilela' },
    title: 'Marta Vilela',
    text: 'Diretora de operações',
  },
  {
    id: 'rui-prado',
    href: '/pessoas/rui-prado',
    person: { name: 'Rui Prado' },
    text: 'Gerente financeiro',
    title: 'Rui Prado',
  },
]

export const companyOpportunitiesItems: readonly RecordGroupListItem[] = [
  {
    id: 'plano-anual',
    badge: { label: 'Proposta', status: 'run' },
    href: '/oportunidades/plano-anual',
    text: 'R$ 48.000',
    title: 'Plano anual de gestão',
  },
  {
    id: 'treinamento',
    badge: { label: 'Triagem', status: 'plan' },
    href: '/oportunidades/treinamento',
    text: 'R$ 18.000',
    title: 'Treinamento da equipe',
  },
  {
    id: 'diagnostico',
    badge: { label: 'Ganho', status: 'success' },
    href: '/oportunidades/diagnostico',
    text: 'R$ 32.000',
    title: 'Diagnóstico inicial',
  },
]

export const companyAddressSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'postalCode',
      kind: 'text',
      label: groupTexts.address.fields.postalCode.label,
      placeholder: groupTexts.address.fields.postalCode.placeholder,
    },
    {
      id: 'street',
      kind: 'text',
      label: groupTexts.address.fields.street.label,
      placeholder: groupTexts.address.fields.street.placeholder,
    },
    {
      id: 'number',
      kind: 'text',
      label: groupTexts.address.fields.number.label,
      placeholder: groupTexts.address.fields.number.placeholder,
    },
    {
      id: 'city',
      kind: 'text',
      label: groupTexts.address.fields.city.label,
      placeholder: groupTexts.address.fields.city.placeholder,
    },
    {
      id: 'state',
      kind: 'text',
      label: groupTexts.address.fields.state.label,
      placeholder: groupTexts.address.fields.state.placeholder,
    },
  ],
  labels: groupTexts.address.labels,
  title: groupTexts.address.title,
})

export const companyAddressValue: RecordGroupValue<
  typeof companyAddressSchema
> = {
  city: 'São Paulo',
  number: '1200',
  postalCode: '04500-000',
  state: 'SP',
  street: 'Avenida Exemplo',
}

export const companyDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'proposal',
    text: '13/11/2026',
    title: 'Proposta comercial.pdf',
    tone: 'info',
  },
]

export const companyRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-10-05T12:00:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const companyActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'reply',
    at: '2026-11-18T12:30:00.000Z',
    body: 'Bom dia! A diretoria pediu a proposta com o prazo de implantação.',
    connector: 'email',
    kind: 'connector',
    object: 'Proposta do plano anual, de Marta Vilela',
    state: 'unanswered',
    verb: 'recebeu',
  },
  {
    id: 'note',
    actor: bruno,
    at: '2026-11-17T18:20:00.000Z',
    body: 'Marta decide junto com o financeiro. O prazo pesa mais que o preço.',
    kind: 'comment',
  },
  {
    id: 'opportunity',
    actor: marina,
    at: '2026-11-16T14:00:00.000Z',
    kind: 'action',
    object: 'Treinamento da equipe',
    verb: 'abriu a oportunidade',
  },
  {
    id: 'proposal',
    at: '2026-11-13T15:00:00.000Z',
    body: 'Olá, Marta. Segue a proposta do plano anual.',
    connector: 'email',
    kind: 'connector',
    object: 'Proposta do plano anual, para Marta Vilela',
    state: 'answered',
    verb: 'enviou',
  },
  {
    id: 'created',
    actor: marina,
    at: '2026-10-05T12:00:00.000Z',
    kind: 'action',
    verb: 'criou o registro',
  },
]

export const companyNotes = [
  {
    children: [
      {
        text: 'Produz para redes de mercado e tem duas unidades. A compra passa ',
      },
      { bold: true, text: 'pela diretoria e pelo financeiro' },
      { text: '.' },
    ],
    type: 'p',
  },
]

export const companySummary = {
  email: 'contato@exemplo.com.br',
  periods: [
    { calls: 1, label: '12/10', meetings: 0, messages: 3, tasks: 1 },
    { calls: 2, label: '19/10', meetings: 1, messages: 2, tasks: 1 },
    { calls: 1, label: '26/10', meetings: 0, messages: 4, tasks: 0 },
    { calls: 2, label: '02/11', meetings: 1, messages: 5, tasks: 2 },
    { calls: 1, label: '09/11', meetings: 1, messages: 4, tasks: 1 },
    { calls: 2, label: '16/11', meetings: 0, messages: 6, tasks: 2 },
  ],
  phone: '+551155550100',
  stats: [
    { id: 'open', label: 'Em aberto', value: 'R$ 66 mil' },
    { id: 'lastContact', label: 'Último contato', value: 'Hoje' },
  ],
  whatsappUrl: 'https://wa.me/551155550100',
}

export const companyIcons = {
  document: FileTextIcon,
  answered: CalendarCheckIcon,
}

export const crm2Record = {
  groups: { address: { city: 'São Paulo', state: 'SP' } },
  properties: {
    linkedin: 'linkedin.com/company/exemplo',
    owner: 'bruno',
    website: 'exemplo.com.br',
  },
  title: companyTitle,
}
