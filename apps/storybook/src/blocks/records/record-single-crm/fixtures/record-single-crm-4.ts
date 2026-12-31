import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  BuildingsIcon,
  CalendarCheckIcon,
  FileTextIcon,
  LinkIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import {
  recordSingleCrm4Labels,
  recordSingleCrm4Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-crm'
import {
  type ActivityEntry,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { team, marina, bruno, recordSchema } from './crm-page.ts'

const groupTexts = recordSingleCrm4Texts.groups
const propertyTexts = recordSingleCrm4Texts.properties.properties

export const opportunityTitle = 'Plano anual de gestão'

export const opportunitySubtitle = 'Exemplo Alimentos'

const opportunityFields = [
  {
    id: 'stage',
    icon: 'phase',
    kind: 'select',
    label: propertyTexts.stage.label,
  },
  {
    id: 'amount',
    currency: 'BRL',
    icon: 'amount',
    kind: 'money',
    label: propertyTexts.amount.label,
  },
  {
    id: 'closeDate',
    calendarDay: true,
    icon: 'due',
    kind: 'date',
    label: propertyTexts.closeDate.label,
  },
  {
    id: 'owner',
    icon: 'person',
    kind: 'person',
    label: propertyTexts.owner.label,
  },
] as const

export const opportunitySchema = defineRecordProperties({
  properties: opportunityFields,
})

export const lostOpportunitySchema = defineRecordProperties({
  properties: [
    ...opportunityFields,
    {
      id: 'lossReason',
      icon: 'status',
      kind: 'select',
      label: propertyTexts.lossReason.label,
      placeholder: propertyTexts.lossReason.placeholder,
    },
  ],
})

export const opportunityStages = [
  { label: 'Novo', value: 'new' },
  { label: 'Triagem', value: 'screening' },
  { label: 'Reunião', value: 'meeting' },
  { label: 'Proposta', value: 'proposal' },
  { label: 'Negociação', value: 'negotiation' },
]

export const opportunityOptions = {
  lossReason: [
    { label: 'Preço', value: 'Preço' },
    { label: 'Prazo', value: 'Prazo' },
    { label: 'Concorrente', value: 'Concorrente' },
    { label: 'Sem resposta', value: 'Sem resposta' },
  ],
  owner: team,
  stage: opportunityStages,
}

export const opportunityProperties: RecordPropertiesValue<
  typeof lostOpportunitySchema
> = {
  amount: 4800000,
  closeDate: '2026-11-30',
  lossReason: null,
  owner: 'bruno',
  stage: 'proposal',
}

export const opportunityContactSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'person',
  iconVariant: 'plain',
  labels: groupTexts.contact.labels,
  title: groupTexts.contact.title,
})

export const opportunityContactItems: readonly RecordGroupListItem[] = [
  {
    id: 'marta-vilela',
    href: '/pessoas/marta-vilela',
    text: 'Diretora de operações',
    title: 'Marta Vilela',
  },
  {
    id: 'email',
    href: 'mailto:marta@exemplo.com.br',
    icon: 'email',
    title: 'marta@exemplo.com.br',
  },
  {
    id: 'phone',
    href: 'tel:+551155550188',
    icon: 'phone',
    title: '+55 11 5555 0188',
  },
]

export const opportunityCompanySchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'company',
  labels: groupTexts.company.labels,
  title: groupTexts.company.title,
})

export const opportunityCompanyItems: readonly RecordGroupListItem[] = [
  {
    id: 'exemplo-alimentos',
    href: '/empresas/exemplo-alimentos',
    title: 'Exemplo Alimentos',
    text: 'São Paulo, SP',
  },
]

export const opportunityDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'proposal',
    text: '13/11/2026',
    title: 'Proposta comercial.pdf',
    tone: 'info',
  },
]

export const opportunityRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-10-05T12:00:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const opportunityAttentionSchema = defineRecordGroup({
  actions: [
    { id: 'open', icon: 'status', label: 'Ver tarefa' },
    { id: 'complete', icon: 'answered', label: 'Concluir tarefa' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const opportunityAttentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'task',
    icon: 'answered',
    text: 'Bruno Lima · hoje',
    title: 'Ligar para Marta sobre a proposta',
  },
]

export const opportunityMoreActions = [
  { id: 'lose', icon: WarningCircleIcon, label: 'Marcar como perdida' },
  { id: 'copy-link', icon: LinkIcon, label: 'Copiar link' },
  { id: 'archive', destructive: true, label: 'Arquivar' },
]

export const opportunityActivityEntries: readonly ActivityEntry[] = [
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
    id: 'stage',
    actor: bruno,
    at: '2026-11-13T15:10:00.000Z',
    kind: 'action',
    object: 'Proposta',
    preposition: 'para',
    subject: 'Etapa',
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

export const opportunityNotes = [
  {
    children: [
      {
        text: 'Plano anual com implantação em duas unidades. A diretoria decide ',
      },
      { bold: true, text: 'até o fim de novembro' },
      { text: '.' },
    ],
    type: 'p',
  },
]

export const opportunityIcons = {
  company: BuildingsIcon,
  document: FileTextIcon,
  overdue: WarningCircleIcon,
  answered: CalendarCheckIcon,
}

export const nextStepWarning: readonly RecordGroupListItem[] = [
  {
    id: 'next-step',
    actions: [],
    icon: 'overdue',
    title: recordSingleCrm4Labels.noNextStep,
  },
]

export const crm4Record = {
  attention: [{ title: 'Ligar para Marta sobre a proposta' }],
  groups: {
    company: [{ title: 'Exemplo Alimentos' }],
    contact: [{ title: 'Marta Vilela' }],
  },
  properties: { amount: 4800000, closeDate: '2026-11-30', owner: 'bruno' },
  title: opportunityTitle,
}
