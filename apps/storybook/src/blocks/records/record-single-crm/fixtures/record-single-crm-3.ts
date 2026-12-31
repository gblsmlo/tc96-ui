import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import {
  BuildingsIcon,
  CalendarCheckIcon,
  FileTextIcon,
} from '@phosphor-icons/react'
import { recordSingleCrm3Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-crm'
import {
  type ActivityEntry,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { marina, bruno, recordSchema } from './crm-page.ts'

const propertyTexts = recordSingleCrm3Texts.properties.properties

export const personTitle = 'Marta Vilela'

export const personSubtitle =
  'Decide a compra · São Paulo, SP · contato desde out. 2026'

export const personSchema = defineRecordProperties({
  properties: [
    {
      id: 'email',
      copyable: true,
      icon: 'email',
      kind: 'email',
      label: propertyTexts.email.label,
    },
    {
      id: 'phone',
      copyable: true,
      icon: 'phone',
      kind: 'phone',
      label: propertyTexts.phone.label,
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
      id: 'jobTitle',
      icon: 'type',
      kind: 'text',
      label: propertyTexts.jobTitle.label,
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

export const personProperties: RecordPropertiesValue<typeof personSchema> = {
  company: 'exemplo-alimentos',
  email: 'marta@exemplo.com.br',
  jobTitle: 'Diretora de operações',
  linkedin: 'linkedin.com/in/marta-exemplo',
  phone: '+551155550188',
}

export const personOpportunitiesItems: readonly RecordGroupListItem[] = [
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
]

export const personDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'proposal',
    text: '13/11/2026',
    title: 'Proposta comercial.pdf',
    tone: 'info',
  },
  {
    id: 'minutes',
    text: '02/11/2026',
    title: 'Ata da reunião.pdf',
    tone: 'info',
  },
]

export const personRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-10-05T12:00:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const personActivityEntries: readonly ActivityEntry[] = [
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
    id: 'phone',
    actor: bruno,
    at: '2026-11-16T14:00:00.000Z',
    kind: 'action',
    subject: 'Telefone',
    verb: 'alterou',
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

export const personNotes = [
  {
    children: [
      { text: 'Prefere falar ' },
      { bold: true, text: 'por e-mail, pela manhã' },
      { text: '. Leva a proposta pronta para a diretoria.' },
    ],
    type: 'p',
  },
]

export const personSummary = {
  email: 'marta@exemplo.com.br',
  periods: [
    { calls: 0, label: '12/10', meetings: 0, messages: 2, tasks: 0 },
    { calls: 1, label: '19/10', meetings: 1, messages: 1, tasks: 1 },
    { calls: 0, label: '26/10', meetings: 0, messages: 3, tasks: 0 },
    { calls: 1, label: '02/11', meetings: 1, messages: 3, tasks: 1 },
    { calls: 1, label: '09/11', meetings: 0, messages: 2, tasks: 0 },
    { calls: 1, label: '16/11', meetings: 0, messages: 4, tasks: 1 },
  ],
  phone: '+551155550188',
  stats: [
    { id: 'opportunities', label: 'Em aberto', value: '2' },
    { id: 'lastContact', label: 'Último contato', value: 'Hoje' },
  ],
  whatsappUrl: 'https://wa.me/551155550188',
}

export const personIcons = {
  company: BuildingsIcon,
  document: FileTextIcon,
  answered: CalendarCheckIcon,
}

export const personCompanies = [
  {
    href: 'https://exemplo.com.br',
    label: 'Exemplo Alimentos',
    value: 'exemplo-alimentos',
  },
  { label: 'Exemplo Logística', value: 'exemplo-logistica' },
]

export const personImageUrl = avatarUrl('Marta Vilela')

export const crm3Record = {
  properties: {
    email: 'marta@exemplo.com.br',
    jobTitle: 'Diretora de operações',
    linkedin: 'linkedin.com/in/marta-exemplo',
  },
  title: personTitle,
}
