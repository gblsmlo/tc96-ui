import type {
  recordGroup1DetailsSchema,
  recordGroup1FinanceSchema,
  recordGroup1IndicatorsSchema,
  recordGroup1InfoSchema,
  recordGroup1LeadSchema,
  recordGroup1PropertiesSchema,
  recordGroup1ScheduleSchema,
} from '@tc96/blocks/application/record-group/record-group-1'
import type {
  recordGroup2ActivitySchema,
  recordGroup2AutomationSchema,
  recordGroup2DocumentsSchema,
  recordGroup2FinanceSchema as financeListSchema,
  recordGroup2LeadSchema as leadListSchema,
} from '@tc96/blocks/application/record-group/record-group-2'
import type { recordGroup3MetricsSchema } from '@tc96/blocks/application/record-group/record-group-3'
import type { RecordGroupValue } from '@tc96/patterns'

export const owners = [
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
]

export const detailsValue: RecordGroupValue<typeof recordGroup1DetailsSchema> =
  {
    birthDate: '1988-03-14T12:00:00.000Z',
    cpf: '123.456.789-09',
    occupation: null,
    owner: 'gabriel',
    source: 'referral',
  }

export const financeFieldsValue: RecordGroupValue<
  typeof recordGroup1FinanceSchema
> = {
  contracted: 'R$ 18.000,00',
  receivable: 'R$ 9.000,00',
  received: 'R$ 9.000,00',
  standing: { label: 'Em dia', text: 'próxima em 10 out', tone: 'success' },
}

export const indicatorsValue: RecordGroupValue<
  typeof recordGroup1IndicatorsSchema
> = {
  health: { label: 'Boa', tone: 'success' },
  priority: { label: 'Normal' },
  risk: { label: 'Alto', tone: 'danger' },
  sla: { label: 'Em risco', text: 'vence em 2 dias', tone: 'warning' },
}

export const leadFieldsValue: RecordGroupValue<typeof recordGroup1LeadSchema> =
  {
    interest: 'banking',
    urgency: null,
  }

export const activityValue: RecordGroupValue<
  typeof recordGroup2ActivitySchema
> = [
  {
    id: 'company',
    text: 'há 1 mês',
    title: 'Gabriel Melo alterou Empresa para PayPal',
  },
  {
    badge: { label: 'Automação', tone: 'info' },
    id: 'stage',
    text: 'há 1 mês',
    title: 'Etapa movida para Qualificado',
  },
  {
    icon: 'personAdd',
    id: 'created',
    text: 'há 1 mês',
    title: 'Ana Souza criou a pessoa',
  },
]

export const automationValue: RecordGroupValue<
  typeof recordGroup2AutomationSchema
> = [
  { icon: 'contract', id: 'contract', title: 'Gerar contrato' },
  { icon: 'email', id: 'documents', title: 'Solicitar documentos' },
  { icon: 'meeting', id: 'appointment', title: 'Agendar consulta' },
  { icon: 'personAdd', id: 'contact', title: 'Criar contato' },
]

export const documentsValue: RecordGroupValue<
  typeof recordGroup2DocumentsSchema
> = [
  {
    badge: { label: 'Assinado', tone: 'success' },
    href: '#procuracao',
    id: 'procuracao',
    text: '12 set',
    title: 'Procuração.pdf',
  },
  {
    badge: { label: 'Rascunho', tone: 'warning' },
    href: '#peticao',
    id: 'peticao',
    text: '3 out',
    title: 'Petição inicial.docx',
  },
  {
    href: '#comprovante',
    id: 'comprovante',
    text: '5 out',
    title: 'Comprovante de residência.jpg',
  },
]

export const financeListValue: RecordGroupValue<typeof financeListSchema> = [
  {
    badge: { label: 'A vencer', tone: 'warning' },
    id: 'fee-1',
    text: 'R$ 4.500,00',
    title: 'Honorários, parcela 1',
    tone: 'warning',
  },
  {
    actions: ['edit', 'remove'],
    badge: { label: 'Pago', tone: 'success' },
    id: 'fee-0',
    text: 'R$ 4.500,00',
    title: 'Honorários, entrada',
    tone: 'success',
  },
  {
    badge: { label: 'Vencido', tone: 'danger' },
    id: 'court',
    text: 'R$ 320,00',
    title: 'Custas processuais',
    tone: 'danger',
  },
]

export const leadListValue: RecordGroupValue<typeof leadListSchema> = [
  {
    badge: { label: 'Aberto', tone: 'info' },
    href: '#lead-labor',
    id: 'labor',
    text: 'Proposta enviada',
    title: 'Ação trabalhista, rescisão indireta',
    tone: 'info',
  },
  {
    badge: { label: 'Ganho', tone: 'success' },
    href: '#lead-contract',
    id: 'contract',
    text: 'Fechamento',
    title: 'Revisão de contrato de aluguel',
    tone: 'success',
  },
  {
    badge: { label: 'Perdido', tone: 'danger' },
    href: '#lead-divorce',
    id: 'divorce',
    text: 'Qualificação',
    title: 'Divórcio consensual',
    tone: 'danger',
  },
]

export const metricsValue: RecordGroupValue<typeof recordGroup3MetricsSchema> =
  {
    conversion: { value: '18,5%' },
    leads: { progress: 0.7, target: 'de 120 planejados', value: 84 },
    revenue: { value: 'R$ 42.000' },
    success: { progress: 0.62, target: 'meta de 70%', value: '62%' },
  }

export const propertiesValue: RecordGroupValue<
  typeof recordGroup1PropertiesSchema
> = {
  owner: 'gabriel',
  priority: 'high',
  status: 'canceled',
  tags: ['campaign'],
  type: 'internal',
  visibility: 'owners',
}

export const scheduleValue: RecordGroupValue<
  typeof recordGroup1ScheduleSchema
> = {
  due: '2026-11-30',
  reminders: ['10', '30', '60', '1440'],
  repeat: 'none',
  start: { day: '2026-11-30', endTime: '01:00', startTime: '00:00' },
}

export const infoValue: RecordGroupValue<typeof recordGroup1InfoSchema> = {
  createdAt: '2026-11-23T01:34:00.000Z',
  createdBy: 'gabriel',
  id: '16',
  updatedAt: '2026-12-05T15:23:00.000Z',
}
