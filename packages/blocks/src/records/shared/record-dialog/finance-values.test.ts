import { describe, expect, it } from 'bun:test'
import { financeCaseExpenseRecordDialogSchema } from './finance-case-expenses-schema-ui'
import { financeSaasExpenseRecordDialogSchema } from './finance-entries-schema-ui'
import {
  clientMoneyKindOf,
  entryKindOf,
  financeRecordDayOf,
  financeRecordDialogSeed,
  formatCents,
  signedStatementAmount,
  splitStatementAmount,
} from './finance-values'

describe('entryKindOf', () => {
  it('resolves an income with a contract to a fee', () => {
    expect(entryKindOf('income', true)).toBe('fee')
    expect(entryKindOf('income', false)).toBe('other_income')
    expect(entryKindOf('expense', true)).toBe('expense')
    expect(entryKindOf('transfer', false)).toBe('transfer')
  })
})

describe('clientMoneyKindOf', () => {
  it('maps received and transfer to the finance entry kinds', () => {
    expect(clientMoneyKindOf('received')).toBe('client_money_in')
    expect(clientMoneyKindOf('transfer')).toBe('client_money_out')
  })
})

describe('statement amounts', () => {
  it('signs the amount by direction and splits it back', () => {
    expect(signedStatementAmount('in', 1500)).toBe(1500)
    expect(signedStatementAmount('out', 1500)).toBe(-1500)
    expect(signedStatementAmount('out', -1500)).toBe(-1500)
    expect(splitStatementAmount(-1500)).toEqual({
      amountCents: 1500,
      direction: 'out',
    })
    expect(splitStatementAmount(900)).toEqual({
      amountCents: 900,
      direction: 'in',
    })
  })
})

describe('financeRecordDayOf', () => {
  it('keeps a calendar day and reads an instant in the given zone', () => {
    expect(financeRecordDayOf('2026-11-30')).toBe('2026-11-30')
    expect(
      financeRecordDayOf('2026-11-29T01:30:00.000Z', 'America/Sao_Paulo'),
    ).toBe('2026-11-28')
    expect(financeRecordDayOf('2026-11-29T01:30:00.000Z', 'UTC')).toBe(
      '2026-11-29',
    )
    expect(financeRecordDayOf(null)).toBeNull()
    expect(financeRecordDayOf('not a date')).toBeNull()
  })
})

describe('formatCents', () => {
  it('formats integer cents as an amount', () => {
    const text = formatCents(123456, { currency: 'BRL', locale: 'pt-BR' })
    expect(text.replace(/\s/g, ' ')).toBe('R$ 1.234,56')
  })
})

describe('financeRecordDialogSeed', () => {
  it('keeps only the values the schema declares', () => {
    expect(
      financeRecordDialogSeed(financeSaasExpenseRecordDialogSchema, {
        amountCents: 1000,
        contractId: 'c1',
        feeType: 'contractual',
        title: 'Hospedagem',
      }),
    ).toEqual({ amountCents: 1000, title: 'Hospedagem' })
  })

  it('reads every date of the schema as a calendar day in the zone', () => {
    expect(
      financeRecordDialogSeed(
        financeCaseExpenseRecordDialogSchema,
        { dueOn: '2026-11-29T01:30:00.000Z' },
        'America/Sao_Paulo',
      ),
    ).toEqual({ dueOn: '2026-11-28' })
  })
})
