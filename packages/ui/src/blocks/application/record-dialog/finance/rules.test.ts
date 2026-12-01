import { describe, expect, it } from 'bun:test'
import { financeAlvaraRecordDialog } from './contexts/alvaras'
import { financeCaseExpenseRecordDialog } from './contexts/case-expenses'
import { financeClientMoneyRecordDialog } from './contexts/client-money'
import { financeEntriesRecordDialog } from './contexts/entries'
import { financePaymentRecordDialog } from './contexts/payments'
import { financeStatementAdjustmentRecordDialog } from './contexts/statement-adjustments'
import { defaultFinanceRecordDialogLabels } from './labels'
import { canSubmitFinanceRecord, financeRecordRowIssue } from './rules'

const today = '2026-11-30'
const canSubmitOn = (receivedOn: string, day = today) =>
  canSubmitFinanceRecord(
    financeAlvaraRecordDialog,
    { amountCents: 1000, receivedOn },
    day,
  )

describe('maxToday', () => {
  it('accepts today, refuses tomorrow, compares days', () => {
    expect(canSubmitOn('2026-11-30')).toBe(true)
    expect(canSubmitOn('2026-11-29')).toBe(true)
    expect(canSubmitOn('2026-12-01')).toBe(false)
  })

  it('accepts an instant of today and refuses an instant of tomorrow', () => {
    expect(canSubmitOn('2026-11-30T12:00:00.000Z')).toBe(true)
    expect(canSubmitOn('2026-12-01T12:00:00.000Z')).toBe(false)
  })

  it('accepts a today that arrives as an instant', () => {
    expect(canSubmitOn('2026-11-30', '2026-11-30T12:00:00.000Z')).toBe(true)
  })
})

describe('last four digits', () => {
  const payment = financePaymentRecordDialog.saas
  const base = {
    amountCents: 1000,
    clientId: 'c1',
    method: 'card',
    occurredAt: today,
    status: 'settled',
    title: 'Plan',
  }

  it('accepts exactly four digits', () => {
    const withLastFour = (lastFour: string) =>
      canSubmitFinanceRecord(payment, { ...base, lastFour }, today)
    expect(withLastFour('4242')).toBe(true)
    for (const text of ['', '424', '42424', '42a2', '4 42'])
      expect(withLastFour(text)).toBe(false)
  })

  it('blocks a card payment without or with a malformed last four', () => {
    expect(canSubmitFinanceRecord(payment, base, today)).toBe(false)
    expect(
      canSubmitFinanceRecord(payment, { ...base, lastFour: '12' }, today),
    ).toBe(false)
    expect(
      canSubmitFinanceRecord(payment, { ...base, lastFour: '4242' }, today),
    ).toBe(true)
  })

  it('does not ask for it when the method is not a card', () => {
    expect(
      canSubmitFinanceRecord(payment, { ...base, method: 'pix' }, today),
    ).toBe(true)
  })
})

describe('entries', () => {
  const lawtech = financeEntriesRecordDialog.lawtech
  const income = {
    amountCents: 1000,
    clientId: 'c1',
    dueOn: today,
    categoryId: 'k1',
    installments: 1,
    title: 'Fee',
  }

  it('needs a contract or a case on a lawtech income', () => {
    expect(canSubmitFinanceRecord(lawtech.income, income, today)).toBe(false)
    expect(
      canSubmitFinanceRecord(lawtech.income, { ...income, caseId: 'x' }, today),
    ).toBe(true)
    expect(
      canSubmitFinanceRecord(
        lawtech.income,
        { ...income, contractId: 'x' },
        today,
      ),
    ).toBe(true)
  })

  it('does not ask a saas income for a case or a contract', () => {
    expect(
      canSubmitFinanceRecord(
        financeEntriesRecordDialog.saas.income,
        income,
        today,
      ),
    ).toBe(true)
  })

  it('refuses a transfer to the same account', () => {
    const transfer = {
      accountId: 'a',
      amountCents: 1000,
      counterpartAccountId: 'a',
      dueOn: today,
    }
    expect(canSubmitFinanceRecord(lawtech.transfer, transfer, today)).toBe(
      false,
    )
    expect(
      canSubmitFinanceRecord(
        lawtech.transfer,
        { ...transfer, counterpartAccountId: 'b' },
        today,
      ),
    ).toBe(true)
  })

  it('keeps the saas forms free of lawtech-only fields', () => {
    const ids = Object.values(financeEntriesRecordDialog.saas).flatMap(
      ({ rows }) => rows.map(({ id }) => id),
    )
    for (const id of ['caseId', 'contractId', 'feeType', 'costCenterId'])
      expect(ids).not.toContain(id)
  })
})

const definitions = [
  financeAlvaraRecordDialog,
  financeCaseExpenseRecordDialog,
  financeStatementAdjustmentRecordDialog,
  ...Object.values(financeClientMoneyRecordDialog),
  ...Object.values(financeEntriesRecordDialog.lawtech),
  ...Object.values(financeEntriesRecordDialog.saas),
  ...Object.values(financePaymentRecordDialog),
]

describe('definitions', () => {
  it('has a default label for every row', () => {
    for (const { rows } of definitions)
      for (const row of rows) {
        const id = row.labelId ?? row.id
        expect(id in defaultFinanceRecordDialogLabels.fields).toBe(true)
        if (row.alternateLabel)
          expect(
            row.alternateLabel.id in defaultFinanceRecordDialogLabels.fields,
          ).toBe(true)
      }
  })
})

describe('installments', () => {
  it('reports a non-numeric installments as its own issue', () => {
    const row = financeEntriesRecordDialog.saas.expense.rows.find(
      ({ id }) => id === 'installments',
    )
    if (!row) throw new Error('missing row')
    expect(
      financeRecordRowIssue(
        financeEntriesRecordDialog.saas.expense,
        row,
        { installments: Number.NaN },
        today,
      ),
    ).toBe('installments')
    expect(
      financeRecordRowIssue(
        financeEntriesRecordDialog.saas.expense,
        row,
        { installments: 121 },
        today,
      ),
    ).toBe('range')
  })
})
