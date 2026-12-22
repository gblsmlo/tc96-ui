import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogOption,
  FinanceRecordDialogPerson,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import type {
  FinanceRecordDialogAlvaraDivision,
  FinanceRecordDialogAlvaraPreviewInput,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-3'
import type { PropertyOption } from '@tc96/patterns'
import { financeRecordDialogToday } from './shared.ts'

export const lawtechAccounts: readonly FinanceRecordDialogAccount[] = [
  { id: 'itau', isDefault: true, label: 'Itaú PJ', type: 'bank' },
  { id: 'bb', label: 'Banco do Brasil', type: 'bank' },
  { id: 'caixa', label: 'Caixa do escritório', type: 'cash' },
  { id: 'cartao', label: 'Cartão corporativo', type: 'credit_card' },
]

export const lawtechCategories: readonly FinanceRecordDialogCategoryOption[] = [
  { direction: 'income', id: 'honorarios', label: 'Honorários' },
  { direction: 'income', id: 'reembolsos', label: 'Reembolsos' },
  { direction: 'expense', id: 'custas', label: 'Custas processuais' },
  { direction: 'expense', id: 'aluguel', label: 'Aluguel' },
  { direction: 'expense', id: 'software', label: 'Software' },
]

export const lawtechClients: readonly PropertyOption[] = [
  { label: 'Moinho Santa Clara Ltda.', value: 'moinho' },
  { label: 'TransVale Logística S.A.', value: 'transvale' },
  { label: 'Helena Prado', value: 'helena' },
  { label: 'Orion Tecnologia Ltda.', value: 'orion' },
  { label: 'Clínica Vida Plena', value: 'clinica' },
]

export const lawtechCases: readonly PropertyOption[] = [
  { label: 'Ação de cobrança', value: 'cobranca-farinha' },
  { label: 'Reclamação trabalhista', value: 'trabalhista-motorista' },
  { label: 'Inventário de Joaquim Prado', value: 'inventario-prado' },
  { label: 'Consultoria societária', value: 'consultoria-orion' },
]

export const lawtechContracts: readonly PropertyOption[] = [
  { label: 'Contrato de honorários 2025/014', value: 'contrato-moinho' },
  { label: 'Contrato de consultoria 2026/003', value: 'contrato-orion' },
]

export const lawtechCostCenters: readonly PropertyOption[] = [
  { label: 'Contencioso cível', value: 'civel' },
  { label: 'Trabalhista', value: 'trabalhista' },
  { label: 'Consultivo', value: 'consultivo' },
]

export const lawtechOwners: readonly FinanceRecordDialogPerson[] = [
  { fallback: 'BN', label: 'Beatriz Nogueira', value: 'beatriz' },
  { fallback: 'RA', label: 'Rafael Antunes', value: 'rafael' },
  { fallback: 'CD', label: 'Camila Duarte', value: 'camila' },
  { fallback: 'TF', label: 'Thiago Freitas', value: 'thiago' },
]

export const lawtechCurrentUserId = 'beatriz'

export const lawtechSucumbenciaPayers: readonly PropertyOption[] = [
  { label: 'Banco Meridional S.A.', value: 'meridional' },
  { label: 'Seguradora Atlântico S.A.', value: 'atlantico' },
]

export const lawtechCaseTarget: FinanceRecordDialogOption = {
  id: 'trabalhista-motorista',
  label: 'Reclamação trabalhista',
}

export const lawtechLawsuit = {
  id: 'inventario-prado',
  title: 'Inventário de Joaquim Prado',
}

export const lawtechAlvaraValues = {
  amountCents: 10000000,
  sucumbenciaCents: 1000000,
  sucumbenciaPayerId: 'meridional',
}

export const lawtechAlvaraDivision: FinanceRecordDialogAlvaraDivision = {
  forInput: {
    accountId: 'itau',
    amountCents: lawtechAlvaraValues.amountCents,
    receivedOn: financeRecordDialogToday,
    reimbursementEntryId: null,
    sucumbenciaCents: lawtechAlvaraValues.sucumbenciaCents,
    sucumbenciaPayerId: lawtechAlvaraValues.sucumbenciaPayerId,
  },
  reimbursements: [
    {
      amountCents: 125000,
      entryId: 'lanc-120',
      label: 'Custas de preparo do recurso',
    },
  ],
  remainder: { amountCents: 6000000, dueOn: '2026-12-15' },
  successFee: { amountCents: 3000000, percent: 30 },
  sucumbencia: { amountCents: 1000000, payer: 'Banco Meridional S.A.' },
}

export const lawtechAlvaraDivisionFor = (
  input: FinanceRecordDialogAlvaraPreviewInput,
): FinanceRecordDialogAlvaraDivision => {
  const successFeeCents = Math.round(input.amountCents * 0.3)
  const sucumbenciaCents = input.sucumbenciaCents ?? 0
  const reimbursementCents =
    lawtechAlvaraDivision.reimbursements.find(
      ({ entryId }) => entryId === input.reimbursementEntryId,
    )?.amountCents ?? 0
  return {
    ...lawtechAlvaraDivision,
    forInput: input,
    remainder: {
      amountCents:
        input.amountCents -
        successFeeCents -
        sucumbenciaCents -
        reimbursementCents,
      dueOn: '2026-12-15',
    },
    successFee: { amountCents: successFeeCents, percent: 30 },
    sucumbencia: input.sucumbenciaCents
      ? {
          amountCents: sucumbenciaCents,
          payer:
            lawtechSucumbenciaPayers.find(
              ({ value }) => value === input.sucumbenciaPayerId,
            )?.label ?? null,
        }
      : null,
  }
}

const digitalAccountMark = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="4" fill="#7c3aed"/><path d="M4 11V5h3.2a2 2 0 0 1 0 4H5.6M8.4 9 11 11" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
)}`

export const lawtechTransferAccounts: readonly FinanceRecordDialogAccount[] = [
  ...lawtechAccounts,
  {
    id: 'conta-digital',
    imageUrl: digitalAccountMark,
    label: 'Conta digital',
    type: 'bank',
  },
]
