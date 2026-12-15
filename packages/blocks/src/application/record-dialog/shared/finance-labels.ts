import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { ptBRPropertyLabels } from '@tc96/patterns/properties/core'
import type { RecordDialogTexts } from '@tc96/patterns/record-dialog/core'
import {
  accountRoleLabels,
  emptyValueLabels,
  propertyLabels,
  stateLabels,
} from '@tc96/primitives/lib/vocabulary'
import type {
  FinanceRecordDialogAdjustmentReason,
  FinanceRecordDialogFeeType,
  FinanceRecordDialogPaymentStatusChoice,
  FinanceRecordDialogStatementDirection,
} from './finance-types'

export const financeRecordDialogFieldLabels = {
  alvaraNumber: 'Número do alvará',
  date: 'Data',
  destinationAccount: accountRoleLabels.destination(propertyLabels.account),
  entry: 'Lançamento',
  firstDue: '1º vencimento',
  installments: 'Parcelas',
  lastFour: 'Final do cartão',
  originAccount: accountRoleLabels.origin(propertyLabels.account),
  paidOn: 'Pago em',
  reason: 'Motivo',
  receipts: 'Comprovantes',
  receivedOn: 'Recebido em',
  reimbursable: 'Reembolsável pelo cliente',
  sucumbencia: 'Sucumbência',
  sucumbenciaPayer: 'Pagador da sucumbência',
  transferOn: 'Repasse em',
} as const

export const financeRecordDialogPlaceholders = {
  lastFour: 'Informar final',
  number: 'Adicionar número',
  client: 'Informar cliente',
} as const

export const financeRecordDialogChoose = (label: string) =>
  emptyValueLabels.placeholder(label)

export const financeRecordDialogInstallmentLabel = (count: number) =>
  count === 1 ? 'À vista' : `${count}x`

export const financeRecordDialogFeeTypeLabels: Record<
  FinanceRecordDialogFeeType,
  string
> = {
  contractual: 'Contratual',
  success: 'Honorário de êxito',
  sucumbencia: 'Sucumbência',
}

export const financeRecordDialogDirectionLabels: Record<
  FinanceRecordDialogStatementDirection,
  string
> = { in: 'Entrada', out: 'Saída' }

export const financeRecordDialogAdjustmentReasonLabels: Record<
  FinanceRecordDialogAdjustmentReason,
  string
> = {
  bank_fee: 'Tarifa bancária',
  correction: 'Correção de lançamento',
  interest: 'Juros e rendimentos',
  other: 'Outro',
  reversal: 'Estorno',
}

export const financeRecordDialogPaymentStatusLabels: Record<
  FinanceRecordDialogPaymentStatusChoice,
  string
> = { pending: stateLabels.pending, settled: stateLabels.paid }

export const financeRecordDialogSteps = {
  adjustment: 'Ajuste',
  alvara: 'Alvará',
  classification: 'Classificação',
  division: 'Divisão do alvará',
  links: 'Vínculos',
  method: 'Cliente e forma de pagamento',
  payment: 'Pagamento',
  sucumbencia: 'Sucumbência',
  values: 'Valores',
} as const

export const financeRecordDialogCommonTexts = {
  cancel: 'Cancelar',
  issues: {
    future: 'A data não pode ser futura.',
    invalid: 'Valor inválido.',
    pattern: 'Informe exatamente 4 dígitos.',
    range: 'O valor deve ser maior que zero.',
    required: 'Preencha este campo.',
  },
  next: 'Avançar',
  previous: 'Voltar',
  saveFailed: 'Não foi possível salvar.',
  stepCount: '{current} de {total}',
} as const satisfies Partial<RecordDialogTexts>

export const financeRecordDialogMessages = {
  amount: 'Informe o valor da transferência.',
  anchor: 'Vincule um contrato ou um caso ou processo.',
  reimbursableLocked: 'Vincule um contrato ao caso para reembolsar.',
  sameAccount: 'Escolha contas diferentes.',
} as const

export const financeRecordDialogEditTexts = {
  adjustment: {
    submit: 'Salvar',
    submitting: 'Salvando…',
    title: 'Editar ajuste',
  },
  caseExpense: {
    submit: 'Salvar',
    submitting: 'Salvando…',
    title: 'Editar despesa',
  },
  clientReceived: {
    submit: 'Salvar',
    submitting: 'Salvando…',
    title: 'Editar valor de cliente recebido',
  },
  clientTransfer: {
    submit: 'Salvar',
    submitting: 'Salvando…',
    title: 'Editar repasse ao cliente',
  },
  entry: {
    submit: 'Salvar',
    submitting: 'Salvando…',
    title: 'Editar lançamento',
  },
  payment: {
    submit: 'Salvar',
    submitting: 'Salvando…',
    title: 'Editar pagamento',
  },
  transfer: {
    submit: 'Salvar',
    submitting: 'Salvando…',
    title: 'Editar transferência',
  },
} as const satisfies Record<string, Partial<RecordDialogTexts>>

export const financeRecordDialogDivisionLabels = {
  dueOn: 'Vencimento do repasse',
  heading: 'Divisão do alvará',
  loading: 'Calculando a divisão…',
  noReimbursement: 'Sem reembolso',
  reimbursement: 'Reembolso de despesa',
  remainder: 'Repasse ao cliente',
  successFee: 'Honorário de êxito',
  sucumbencia: 'Sucumbência',
} as const

export const financeRecordDialogDisplayLabels = {
  date: ptBRPropertyLabels.date,
  files: {
    ...ptBRPropertyLabels.files,
    add: 'Anexar comprovante',
  },
  people: ptBRPropertyLabels.people,
  select: ptBRPropertyLabels.select,
  tags: ptBRPropertyLabels.tags,
  text: ptBRPropertyLabels.text,
} satisfies RecordPropertyDisplayLabels

export function resolveFinanceRecordDialogDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = financeRecordDialogDisplayLabels
  return {
    date: { ...base.date, ...labels?.date },
    files: { ...base.files, ...labels?.files },
    people: { ...base.people, ...labels?.people },
    schedule: labels?.schedule,
    select: { ...base.select, ...labels?.select },
    tags: { ...base.tags, ...labels?.tags },
    text: { ...base.text, ...labels?.text },
  }
}
