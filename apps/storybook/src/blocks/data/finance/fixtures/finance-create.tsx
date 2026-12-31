import {
  RecordDialogFinance1,
  RecordDialogFinance4,
  RecordDialogFinance5,
  RecordDialogFinance6,
} from '@tc96/blocks/records/record-dialog'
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
import type { CollectionCreateDialog } from '../../shared/collection-screen.tsx'
import { financeRecordDialogAdjustmentReasonLabels } from './finance-labels-texts.ts'
import {
  recordDialogFinanceDisplayLabels,
  recordDialogFinanceLabels,
  recordDialogFinance1Texts,
  recordDialogFinance6Texts,
  recordDialogFinance5Texts,
  recordDialogFinance4Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { recordDialogFinance1Schemas } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-1'
import { withTexts } from '@tc96/core/texts'
import { recordDialogFinance6Schema } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-6'
import { recordDialogFinance5Schemas } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-5'
import { recordDialogFinance4Schemas } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-4'

const today = '2026-11-30'

const timeZone = 'America/Sao_Paulo'

type Values = Readonly<Record<string, unknown>>

const nextId = (prefix: string) => `${prefix}-${crypto.randomUUID()}`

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
    dialog: CollectionCreateDialog,
    onCreate: (values: Values) => void,
  ) {
    return (
      <RecordDialogFinance1
        displayLabels={recordDialogFinanceDisplayLabels}
        labels={recordDialogFinanceLabels}
        schema={withTexts(
          recordDialogFinance1Schemas.lawtech.income,
          recordDialogFinance1Texts.lawtech.income,
        )}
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
  return (dialog: CollectionCreateDialog) =>
    render(dialog, (values) => dialog.add(entryOf(values, dataset)))
}

export function createFinanceReceivable(dataset: FinanceDataset) {
  const render = entryDialog(dataset)
  return (dialog: CollectionCreateDialog) =>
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
      dialog.add(receivable)
    })
}

export function createFinanceAdjustment(dataset: FinanceDataset) {
  return function AdjustmentDialog(dialog: CollectionCreateDialog) {
    return (
      <RecordDialogFinance6
        displayLabels={recordDialogFinanceDisplayLabels}
        labels={recordDialogFinanceLabels}
        schema={withTexts(
          recordDialogFinance6Schema,
          recordDialogFinance6Texts,
        )}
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
          const line: FinanceStatementLine = {
            amountCents,
            balanceCents: 0,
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
          dialog.add(line)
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
  return function PaymentDialog(dialog: CollectionCreateDialog) {
    return (
      <RecordDialogFinance5
        displayLabels={recordDialogFinanceDisplayLabels}
        labels={recordDialogFinanceLabels}
        schema={withTexts(
          recordDialogFinance5Schemas.fintech,
          recordDialogFinance5Texts.fintech,
        )}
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
          dialog.add(payment)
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
  return function ClientMoneyDialog(dialog: CollectionCreateDialog) {
    return (
      <RecordDialogFinance4
        displayLabels={recordDialogFinanceDisplayLabels}
        labels={recordDialogFinanceLabels}
        schema={withTexts(
          recordDialogFinance4Schemas.received,
          recordDialogFinance4Texts.received,
        )}
        locale="pt-BR"
        accounts={dataset.accounts}
        defaultValues={{ ownerId: dataset.owners[0]?.id ?? null }}
        kind="received"
        onCreate={(values) => {
          dialog.add({
            balanceCents: cents(values.amountCents),
            id: nextId('cliente'),
            title: labelOf(dataset.clients, values.clientId) ?? 'Sem cliente',
          } as FinanceClientBalance)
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
