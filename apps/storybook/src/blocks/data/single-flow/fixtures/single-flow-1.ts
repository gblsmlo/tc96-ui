import { recordSingleFlow1Labels } from '@tc96/locales/pt-BR/blocks/records/record-single-flow'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
  type StatusType,
} from '@tc96/patterns'

const { properties, statuses } = recordSingleFlow1Labels

export const requestSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'number',
      label: properties.status,
      placeholder: recordSingleFlow1Labels.noValue,
      readOnly: true,
    },
    {
      id: 'statusText',
      icon: 'tags',
      kind: 'select',
      label: properties.statusText,
      options: [
        {
          appearance: { kind: 'status', value: 'done' },
          label: statuses.done,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'in-review' },
          label: statuses['format-changed'],
          value: 'format-changed',
        },
        {
          appearance: { kind: 'status', value: 'blocked' },
          label: statuses['no-answer'],
          value: 'no-answer',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: statuses.refused,
          value: 'refused',
        },
        {
          appearance: { kind: 'status', value: 'backlog' },
          label: statuses['not-sent'],
          value: 'not-sent',
        },
      ],
      readOnly: true,
    },
    {
      id: 'duration',
      icon: 'due',
      kind: 'text',
      label: properties.duration,
      placeholder: recordSingleFlow1Labels.noValue,
      readOnly: true,
    },
    {
      id: 'format',
      icon: 'type',
      kind: 'text',
      label: properties.format,
      placeholder: recordSingleFlow1Labels.noValue,
      readOnly: true,
    },
  ],
})

type FieldFormat = keyof (typeof recordSingleFlow1Labels)['formats']
type RequestStatus = keyof typeof statuses

interface ResponseField {
  /** Only when the service sent another format. */
  expected?: FieldFormat
  format: FieldFormat
  name: string
  value: string
}

interface FlowRequest {
  /** What the person should know or do, when there is something to do. */
  advice?: { action: string; text: string; tone: 'error' | 'warning' }
  body?: { fields: readonly ResponseField[]; json: string }
  id: string
  name: string
  properties: RecordPropertiesValue<typeof requestSchema>
  sentAt: string
  status: RequestStatus
  subject: string
}

export const requestTones: Record<RequestStatus, StatusType> = {
  done: 'success',
  'format-changed': 'warning',
  'no-answer': 'error',
  'not-sent': 'plan',
  refused: 'error',
}

export const requestsTitle = 'Requisições ao Data Juri'

export const flowRequests: readonly FlowRequest[] = [
  {
    advice: {
      action: 'Ajustar formato',
      text: 'O processo foi criado, mas o app não gravou o valor da causa.',
      tone: 'warning',
    },
    body: {
      fields: [
        { format: 'number', name: 'id', value: '98123' },
        {
          format: 'text',
          name: 'numero',
          value: '0001234-56.2026.8.26.0100',
        },
        {
          expected: 'number',
          format: 'text',
          name: 'valorCausa',
          value: '45.000,00',
        },
        { format: 'date', name: 'criadoEm', value: '2026-12-30' },
      ],
      json: `{
  "id": 98123,
  "numero": "0001234-56.2026.8.26.0100",
  "valorCausa": "45.000,00",
  "criadoEm": "2026-12-30"
}`,
    },
    id: 'req-01',
    name: 'Criar processo',
    properties: {
      duration: '840 ms',
      format: 'JSON, 3 de 4 campos certos',
      status: 200,
      statusText: 'format-changed',
    },
    sentAt: '2026-12-30T17:32:08Z',
    status: 'format-changed',
    subject: 'Marina Silva',
  },
  {
    advice: {
      action: 'Reenviar',
      text: 'Foram 3 tentativas, e a tarefa pode ter sido criada mesmo assim. Confira no Data Juri antes de reenviar, para não duplicar.',
      tone: 'error',
    },
    id: 'req-02',
    name: 'Criar tarefa',
    properties: {
      duration: '30 s',
      format: null,
      status: null,
      statusText: 'no-answer',
    },
    sentAt: '2026-12-30T17:20:11Z',
    status: 'no-answer',
    subject: 'Réplica de João Prado',
  },
  {
    advice: {
      action: 'Corrigir CPF',
      text: 'O CPF do cliente é inválido. Nada mudou no Data Juri.',
      tone: 'error',
    },
    body: {
      fields: [
        { format: 'text', name: 'erro', value: 'CPF inválido' },
        { format: 'text', name: 'campo', value: 'cpf' },
      ],
      json: `{
  "erro": "CPF inválido",
  "campo": "cpf"
}`,
    },
    id: 'req-03',
    name: 'Atualizar cliente',
    properties: {
      duration: '210 ms',
      format: 'JSON',
      status: 422,
      statusText: 'refused',
    },
    sentAt: '2026-12-30T16:58:40Z',
    status: 'refused',
    subject: 'João Prado',
  },
  {
    advice: {
      action: 'Completar dados',
      text: 'Falta o número do processo, que o Data Juri exige.',
      tone: 'warning',
    },
    id: 'req-04',
    name: 'Criar processo',
    properties: {
      duration: null,
      format: null,
      status: null,
      statusText: 'not-sent',
    },
    sentAt: '2026-12-30T16:40:00Z',
    status: 'not-sent',
    subject: 'Ana Costa',
  },
  {
    body: {
      fields: [
        { format: 'number', name: 'total', value: '2' },
        { format: 'list', name: 'itens', value: '2 itens' },
        { format: 'empty', name: 'proximaPagina', value: '—' },
      ],
      json: `{
  "total": 2,
  "itens": [
    { "data": "2026-12-28", "descricao": "Conclusos" },
    { "data": "2026-12-20", "descricao": "Juntada de petição" }
  ],
  "proximaPagina": null
}`,
    },
    id: 'req-05',
    name: 'Buscar andamentos',
    properties: {
      duration: '320 ms',
      format: 'JSON',
      status: 200,
      statusText: 'done',
    },
    sentAt: '2026-12-30T14:05:02Z',
    status: 'done',
    subject: 'Marina Silva',
  },
]
