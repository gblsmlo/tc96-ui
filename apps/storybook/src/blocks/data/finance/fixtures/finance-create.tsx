import { RecordDialogFinance1 } from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import { RecordDialogFinance4 } from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-4'
import { RecordDialogFinance5 } from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-5'
import { RecordDialogFinance6 } from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-6'
import type {
  FinanceClientBalance,
  FinanceEntry,
  FinanceOption,
  FinancePayment,
  FinancePerson,
  FinanceReceivable,
  FinanceStatementLine,
} from '@tc96/blocks/data/finance/finance-1'
import type { FinanceDataset } from './dataset.ts'
import type { FinanceCreateDialog } from './finance-screen.tsx'
import { recordDialogFinance6PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-6.ts'
import { recordDialogFinance1PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-1.ts'
import { recordDialogFinance4PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-4.ts'
import { recordDialogFinance5PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-5.ts'
import { financeRecordDialogAdjustmentReasonLabels } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/shared/finance-labels.ts'

const today = '2026-11-30'

const timeZone = 'America/Sao_Paulo'

type Values = Readonly<Record<string, unknown>>

let created = 0

const nextId = (prefix: string) => `${prefix}-nova-${++created}`

const text = (value: unknown) => (typeof value === 'string' ? value : null)

const cents = (value: unknown) => (typeof value === 'number' ? value : 0)

const optionsOf = (items: readonly FinanceOption[]) =>
  items.map((item) => ({ label: item.label, value: item.id }))

const peopleOf = (people: readonly FinancePerson[]) =>
  people.map((person) => ({
    imageUrl: person.imageUrl,
    label: person.label,
    value: person.id,
  }))

const labelOf = (items: readonly FinanceOption[], id: unknown) =>
  items.find((item) => item.id === id)?.label ?? null

function entryOf(values: Values, dataset: FinanceDataset): FinanceEntry {
  return {
    accountId: text(values.accountId),
    amountCents: cents(values.amountCents),
    canEdit: true,
    caseId: text(values.caseId),
    categoryId: text(values.categoryId),
    clientId: text(values.clientId),
    dueOn: text(values.dueOn) ?? today,
    feeType: null,
    id: nextId('lanc'),
    kind: values.contractId ? 'fee' : 'other_income',
    ownerId: text(values.ownerId),
    situation: 'open',
    title:
      text(values.title) ??
      labelOf(dataset.clients, values.clientId) ??
      'Novo lançamento',
  }
}

function entryDialog(dataset: FinanceDataset) {
  return function EntryDialog(
    dialog: FinanceCreateDialog,
    onCreate: (values: Values) => void,
  ) {
    return (
      <RecordDialogFinance1
        {...recordDialogFinance1PtBr('lawtech', 'income')}
        locale="pt-BR"
        accounts={dataset.accounts}
        categories={dataset.categories}
        category="lawtech"
        defaultValues={{ ownerId: dataset.owners[0]?.id ?? null }}
        onCreate={(values) => onCreate(values as Values)}
        onOpenChange={dialog.onOpenChange}
        open={dialog.open}
        options={{
          caseId: optionsOf(dataset.cases),
          clientId: optionsOf(dataset.clients),
          ownerId: peopleOf(dataset.owners),
        }}
        timeZone={timeZone}
        today={today}
        type="income"
      />
    )
  }
}

export function createFinanceEntry(dataset: FinanceDataset) {
  const render = entryDialog(dataset)
  return (dialog: FinanceCreateDialog) =>
    render(dialog, (values) =>
      dialog.change((records) => [entryOf(values, dataset), ...records]),
    )
}

export function createFinanceReceivable(dataset: FinanceDataset) {
  const render = entryDialog(dataset)
  return (dialog: FinanceCreateDialog) =>
    render(dialog, (values) => {
      const installments = Number(values.installments) || 1
      const receivable: FinanceReceivable = {
        amountCents: cents(values.amountCents),
        canContact: true,
        canEditStatus: true,
        charge: null,
        chargeAction: 'issue',
        chargeFailedOn: null,
        due: { label: 'A vencer', tone: 'neutral' },
        id: nextId('parcela'),
        installment:
          installments > 1 ? { count: installments, number: 1 } : null,
        lastContact: '—',
        service: text(values.title) ?? 'Novo lançamento',
        title: labelOf(dataset.clients, values.clientId) ?? 'Sem cliente',
      }
      dialog.change((records) => [receivable, ...records])
    })
}

export function createFinanceAdjustment(dataset: FinanceDataset) {
  return function AdjustmentDialog(dialog: FinanceCreateDialog) {
    return (
      <RecordDialogFinance6
        {...recordDialogFinance6PtBr}
        locale="pt-BR"
        accounts={dataset.accounts}
        onCreate={(values) => {
          const amountCents =
            values.direction === 'out'
              ? -Math.abs(cents(values.amountCents))
              : Math.abs(cents(values.amountCents))
          const reason = values.reason
            ? financeRecordDialogAdjustmentReasonLabels[values.reason]
            : null
          dialog.change((records) => {
            const lines = records as readonly FinanceStatementLine[]
            const line: FinanceStatementLine = {
              amountCents,
              balanceCents: (lines.at(-1)?.balanceCents ?? 0) + amountCents,
              canEdit: true,
              categoryId: text(values.categoryId),
              counterpartAccount: null,
              day: text(values.day) ?? today,
              entryId: text(values.entryId),
              id: nextId('ajuste'),
              kind: amountCents > 0 ? 'transfer_in' : 'transfer_out',
              reason,
              title: reason ?? 'Ajuste de extrato',
            }
            return [...lines, line]
          })
        }}
        onOpenChange={dialog.onOpenChange}
        open={dialog.open}
        options={{
          categoryId: optionsOf(dataset.categories),
          entryId: dataset.entries.map((entry) => ({
            label: entry.title,
            value: entry.id,
          })),
        }}
        timeZone={timeZone}
        today={today}
      />
    )
  }
}

export function createFinancePayment() {
  return function PaymentDialog(dialog: FinanceCreateDialog) {
    return (
      <RecordDialogFinance5
        {...recordDialogFinance5PtBr('fintech')}
        locale="pt-BR"
        category="fintech"
        onCreate={(values) => {
          const payment: FinancePayment = {
            amountCents: cents(values.amountCents),
            canEditStatus: true,
            client: text((values as unknown as Values).client) ?? 'Sem cliente',
            id: nextId('txn'),
            lastFour: text(values.lastFour),
            method: (text(values.method) ?? 'pix') as FinancePayment['method'],
            occurredAt: `${text(values.occurredAt) ?? today}T12:00:00.000Z`,
            status: (text(values.status) ??
              'pending') as FinancePayment['status'],
            title: text(values.title) ?? 'Novo pagamento',
          }
          dialog.change((records) => [payment, ...records])
        }}
        onOpenChange={dialog.onOpenChange}
        open={dialog.open}
        timeZone={timeZone}
        today={today}
      />
    )
  }
}

export function createFinanceClientMoney(dataset: FinanceDataset) {
  return function ClientMoneyDialog(dialog: FinanceCreateDialog) {
    return (
      <RecordDialogFinance4
        {...recordDialogFinance4PtBr('received')}
        locale="pt-BR"
        accounts={dataset.accounts}
        defaultValues={{ ownerId: dataset.owners[0]?.id ?? null }}
        kind="received"
        onCreate={(values) => {
          const client = labelOf(dataset.clients, values.clientId)
          const amountCents = cents(values.amountCents)
          dialog.change((records) => {
            const balances = records as readonly FinanceClientBalance[]
            if (!balances.some((balance) => balance.title === client))
              return [
                {
                  balanceCents: amountCents,
                  id: nextId('cliente'),
                  title: client ?? 'Sem cliente',
                },
                ...balances,
              ]
            return balances.map((balance) =>
              balance.title === client
                ? {
                    ...balance,
                    balanceCents: balance.balanceCents + amountCents,
                  }
                : balance,
            )
          })
        }}
        onOpenChange={dialog.onOpenChange}
        open={dialog.open}
        options={{
          caseId: optionsOf(dataset.cases),
          clientId: optionsOf(dataset.clients),
          ownerId: peopleOf(dataset.owners),
        }}
        timeZone={timeZone}
        today={today}
      />
    )
  }
}
