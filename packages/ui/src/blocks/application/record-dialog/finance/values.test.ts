import { describe, expect, it } from 'bun:test'
import { financeEntriesRecordDialog } from './contexts/entries'
import {
  clientMoneyKindOf,
  entryKindOf,
  paymentDraftOf,
  resolveEntryKind,
  signedStatementAmount,
  splitStatementAmount,
  statementAdjustmentDraftOf,
  toClientMoneyValues,
  toEntryValues,
  toPaymentValues,
  toStatementAdjustmentValues,
} from './values'

const clients = [
  { id: 'c1', label: 'Acme' },
  { id: 'c2', label: 'Globex' },
]

describe('entryKindOf', () => {
  it('resolves income with a contract to a fee', () => {
    expect(entryKindOf('income', true)).toBe('fee')
    expect(entryKindOf('income', false)).toBe('other_income')
    expect(entryKindOf('expense', true)).toBe('expense')
    expect(entryKindOf('transfer', false)).toBe('transfer')
  })
})

describe('toEntryValues', () => {
  const { lawtech, saas } = financeEntriesRecordDialog

  it('maps a lawtech income with a contract to a fee', () => {
    const values = toEntryValues(lawtech.income, 'income', {
      amountCents: 5000,
      clientId: 'c1',
      contractId: 'k1',
      dueOn: '2026-12-10',
      feeType: 'sucumbencia',
      installments: 3,
      title: ' Retainer ',
    })
    expect(values).toMatchObject({
      amountCents: 5000,
      clientId: 'c1',
      contractId: 'k1',
      dueOn: '2026-12-10',
      feeType: 'sucumbencia',
      installments: 3,
      kind: 'fee',
      title: 'Retainer',
    })
  })

  it('keeps a saved success fee type and drops the type without a contract', () => {
    const base = {
      amountCents: 1,
      clientId: 'c1',
      dueOn: '2026-12-10',
      title: 't',
    }
    expect(
      toEntryValues(lawtech.income, 'income', {
        ...base,
        contractId: 'k',
        feeType: 'success',
      }).feeType,
    ).toBe('success')
    expect(
      toEntryValues(lawtech.income, 'income', {
        ...base,
        caseId: 'x',
        feeType: 'contractual',
      }),
    ).toMatchObject({ feeType: null, kind: 'other_income' })
  })

  it('ignores lawtech fields on a saas income', () => {
    const values = toEntryValues(saas.income, 'income', {
      amountCents: 1,
      caseId: 'x',
      clientId: 'c1',
      contractId: 'k',
      dueOn: '2026-12-10',
      title: 't',
    })
    expect(values).toMatchObject({
      caseId: null,
      contractId: null,
      feeType: null,
      kind: 'other_income',
    })
  })

  it('maps a transfer to the two accounts and no title', () => {
    expect(
      toEntryValues(lawtech.transfer, 'transfer', {
        accountId: 'a',
        amountCents: 100,
        counterpartAccountId: 'b',
        dueOn: '2026-11-30',
        title: 'ignored',
      }),
    ).toMatchObject({
      accountId: 'a',
      counterpartAccountId: 'b',
      installments: null,
      kind: 'transfer',
      title: '',
    })
  })
})

describe('client money', () => {
  it('maps received and transfer to the finance entry kinds', () => {
    expect(clientMoneyKindOf('received')).toBe('client_money_in')
    expect(clientMoneyKindOf('transfer')).toBe('client_money_out')
  })

  it('emits the mapped kind and the finance field names', () => {
    expect(
      toClientMoneyValues('transfer', {
        amountCents: 900,
        clientId: 'c1',
        dueOn: '2026-12-02',
        title: 'Repasse',
      }),
    ).toMatchObject({
      amountCents: 900,
      caseId: null,
      clientId: 'c1',
      dueOn: '2026-12-02',
      kind: 'client_money_out',
      title: 'Repasse',
    })
  })
})

describe('payments', () => {
  const draft = {
    amountCents: 1990,
    client: ' Maria ',
    clientId: 'c2',
    lastFour: '4242',
    method: 'card',
    occurredAt: '2026-11-30T12:00:00.000Z',
    status: 'pending',
    title: 'Plan',
  }

  it('keeps the free-text client and the last four of a card', () => {
    expect(toPaymentValues('fintech', draft, undefined)).toEqual({
      amountCents: 1990,
      client: 'Maria',
      lastFour: '4242',
      method: 'card',
      occurredAt: '2026-11-30',
      status: 'pending',
      title: 'Plan',
    })
  })

  it('resolves the saas client name from its option', () => {
    expect(toPaymentValues('saas', draft, clients).client).toBe('Globex')
  })

  it('drops the last four when the method is not a card', () => {
    expect(
      toPaymentValues('fintech', { ...draft, method: 'pix' }, undefined)
        .lastFour,
    ).toBeNull()
  })

  it('seeds the saas client option from the saved name', () => {
    const initial = paymentDraftOf('saas', clients, '2026-11-30', {
      client: 'Acme',
    })
    expect(initial.clientId).toBe('c1')
    expect(initial.status).toBe('settled')
    expect(
      paymentDraftOf('fintech', undefined, '2026-11-30', undefined),
    ).toMatchObject({
      client: null,
      occurredAt: '2026-11-30',
    })
  })
})

describe('statement adjustments', () => {
  it('signs the amount by direction', () => {
    expect(signedStatementAmount('in', 500)).toBe(500)
    expect(signedStatementAmount('out', 500)).toBe(-500)
    expect(splitStatementAmount(-500)).toEqual({
      amountCents: 500,
      direction: 'out',
    })
    expect(splitStatementAmount(500)).toEqual({
      amountCents: 500,
      direction: 'in',
    })
  })

  it('emits a signed reversal line', () => {
    expect(
      toStatementAdjustmentValues(
        {
          accountId: 'a',
          amountCents: 700,
          categoryId: 'k',
          day: '2026-11-29',
          direction: 'out',
          entryId: 'e1',
          reason: ' Duplicate ',
        },
        [{ id: 'k', label: 'Fees' }],
      ),
    ).toEqual({
      accountId: 'a',
      amountCents: -700,
      category: 'Fees',
      day: '2026-11-29',
      entryId: 'e1',
      kind: 'reversal',
      reason: 'Duplicate',
      title: 'Duplicate',
    })
  })

  it('seeds the draft from a saved signed line', () => {
    expect(
      statementAdjustmentDraftOf(
        'a',
        [{ id: 'k', label: 'Fees' }],
        '2026-11-30',
        {
          amountCents: -700,
          category: 'Fees',
        },
      ),
    ).toMatchObject({ amountCents: 700, categoryId: 'k', direction: 'out' })
  })
})

describe('resolveEntryKind', () => {
  it('keeps a saved kind that is not derived from the form', () => {
    expect(
      resolveEntryKind('expense', false, { kind: 'expense_reimbursement' }),
    ).toBe('expense_reimbursement')
    expect(resolveEntryKind('income', false, { kind: 'client_money_in' })).toBe(
      'client_money_in',
    )
  })

  it('keeps fee and other income while the contract stays as it was', () => {
    expect(resolveEntryKind('income', false, { kind: 'fee' })).toBe(
      'other_income',
    )
    expect(
      resolveEntryKind('income', true, { contractId: 'k', kind: 'fee' }),
    ).toBe('fee')
    expect(
      resolveEntryKind('income', false, {
        contractId: null,
        kind: 'other_income',
      }),
    ).toBe('other_income')
  })

  it('re-derives when the contract is set or unset on edit', () => {
    expect(
      resolveEntryKind('income', true, {
        contractId: null,
        kind: 'other_income',
      }),
    ).toBe('fee')
    expect(
      resolveEntryKind('income', false, { contractId: 'k', kind: 'fee' }),
    ).toBe('other_income')
  })

  it('keeps a saved fee that arrives without a contract id', () => {
    expect(resolveEntryKind('income', true, { kind: 'fee' })).toBe('fee')
  })
})

describe('payment day in a time zone', () => {
  it('reads a saved instant in the given zone', () => {
    const saved = { occurredAt: '2026-11-29T01:30:00.000Z' }
    expect(
      paymentDraftOf(
        'fintech',
        undefined,
        '2026-12-01',
        saved,
        'America/Sao_Paulo',
      ).occurredAt,
    ).toBe('2026-11-28')
    expect(
      paymentDraftOf('fintech', undefined, '2026-12-01', saved, 'UTC')
        .occurredAt,
    ).toBe('2026-11-29')
  })
})
