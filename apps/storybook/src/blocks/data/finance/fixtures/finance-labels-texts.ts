import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { accountTypeLabels } from '../../../../config/vocabulary.ts'

export const financeRecordDialogLabels = {
  accountTypes: accountTypeLabels,
  anchor: 'Vincule um contrato ou um caso ou processo.',
  division: {
    dueOn: 'Vencimento do repasse',
    heading: 'Divisão do alvará',
    loading: 'Calculando a divisão…',
    noReimbursement: 'Sem reembolso',
    reimbursement: 'Reembolso de despesa',
    remainder: 'Repasse ao cliente',
    successFee: 'Honorário de êxito',
    sucumbencia: 'Sucumbência',
  },
  feeTypes: {
    contractual: 'Contratual',
    success: 'Honorário de êxito',
    sucumbencia: 'Sucumbência',
  },
  reimbursableLocked: 'Vincule um contrato ao caso para reembolsar.',
  sameAccount: 'Escolha contas diferentes.',
}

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
}

export const financeRecordDialogAdjustmentReasonLabels = {
  bank_fee: 'Tarifa bancária',
  correction: 'Correção de lançamento',
  interest: 'Juros e rendimentos',
  other: 'Outro',
  reversal: 'Estorno',
}
