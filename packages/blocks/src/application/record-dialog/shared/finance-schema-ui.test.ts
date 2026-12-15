import { describe, expect, it } from 'bun:test'
import {
  isRecordPropertyVisible,
  recordPropertyIssues,
  recordPropertyLabel,
} from '@tc96/patterns/properties/lib/record-property-rules'
import type { RecordDialogDefinition } from '@tc96/patterns/record-dialog/core'
import { financeAlvaraRecordDialogSchema } from './finance-alvaras-schema-ui'
import { financeCaseExpenseRecordDialogSchema } from './finance-case-expenses-schema-ui'
import { financeClientMoneyRecordDialogSchemas } from './finance-client-money-schema-ui'
import {
  financeEntryRecordDialogSchemas,
  financeLawtechIncomeRecordDialogSchema,
  financeTransferRecordDialogSchema,
} from './finance-entries-schema-ui'
import { financePaymentRecordDialogSchemas } from './finance-payments-schema-ui'
import {
  validateFinanceIncomeAnchor,
  validateFinanceTransfer,
} from './finance-rules'
import { financeStatementAdjustmentRecordDialogSchema } from './finance-statement-adjustments-schema-ui'

const schemas: readonly RecordDialogDefinition[] = [
  ...Object.values(financeEntryRecordDialogSchemas.lawtech),
  ...Object.values(financeEntryRecordDialogSchemas.saas),
  financeCaseExpenseRecordDialogSchema,
  financeAlvaraRecordDialogSchema,
  ...Object.values(financeClientMoneyRecordDialogSchemas),
  ...Object.values(financePaymentRecordDialogSchemas),
  financeStatementAdjustmentRecordDialogSchema,
]

const today = '2026-11-30'

const propertyOf = (schema: RecordDialogDefinition, id: string) => {
  const property = schema.properties.find((item) => item.id === id)
  if (!property) throw new Error(`no property ${id}`)
  return property
}

describe('finance schemas', () => {
  it('splits every schema with more than five rows into steps of at most five', () => {
    for (const schema of schemas) {
      if (schema.properties.length <= 5) continue
      expect(schema.groups?.length ?? 0).toBeGreaterThan(1)
      for (const group of schema.groups ?? [])
        expect(group.properties.length).toBeLessThanOrEqual(5)
    }
  })

  it('gives the alvará division a step of its own, after Sucumbência', () => {
    expect(
      financeAlvaraRecordDialogSchema.groups?.map((group) => group.id),
    ).toEqual(['alvara', 'sucumbencia', 'division'])
    expect(financeAlvaraRecordDialogSchema.groups?.at(-1)?.properties).toEqual(
      [],
    )
  })

  it('shows every property and draws no icon', () => {
    for (const schema of schemas) {
      expect([...schema.defaults].sort()).toEqual(
        schema.properties.map(({ id }) => id).sort(),
      )
      for (const property of schema.properties)
        expect(property.icon).toBeUndefined()
    }
  })

  it('refuses an amount of zero and more than 120 installments', () => {
    const schema = financeLawtechIncomeRecordDialogSchema
    const issues = recordPropertyIssues(schema.properties, {
      amountCents: 0,
      installments: 121,
    })
    expect(issues.amountCents).toBe('range')
    expect(issues.installments).toBe('range')
    expect(
      recordPropertyIssues(schema.properties, { installments: 120 })
        .installments,
    ).toBeUndefined()
  })

  it('names the due date 1º vencimento above one installment', () => {
    const dueOn = propertyOf(financeLawtechIncomeRecordDialogSchema, 'dueOn')
    expect(recordPropertyLabel(dueOn, { installments: 1 })).toBe('Vencimento')
    expect(recordPropertyLabel(dueOn, { installments: 2 })).toBe(
      '1º vencimento',
    )
  })

  it('shows the fee type only once a contract is chosen', () => {
    const feeType = propertyOf(
      financeLawtechIncomeRecordDialogSchema,
      'feeType',
    )
    expect(isRecordPropertyVisible(feeType, { contractId: null })).toBe(false)
    expect(isRecordPropertyVisible(feeType, { contractId: 'c1' })).toBe(true)
  })

  it('asks for the last four digits of a card only', () => {
    const schema = financePaymentRecordDialogSchemas.saas
    const lastFour = propertyOf(schema, 'lastFour')
    expect(isRecordPropertyVisible(lastFour, { method: 'pix' })).toBe(false)
    expect(
      recordPropertyIssues(schema.properties, { lastFour: null, method: 'pix' })
        .lastFour,
    ).toBeUndefined()
    expect(
      recordPropertyIssues(schema.properties, {
        lastFour: '12',
        method: 'card',
      }).lastFour,
    ).toBe('pattern')
    expect(
      recordPropertyIssues(schema.properties, {
        lastFour: '1234',
        method: 'card',
      }).lastFour,
    ).toBeUndefined()
  })

  it('refuses a date after today where the date is in the past', () => {
    const issues = (schema: RecordDialogDefinition, id: string, day: string) =>
      recordPropertyIssues(schema.properties, { [id]: day }, { today })[id]
    expect(
      issues(financeTransferRecordDialogSchema, 'dueOn', '2026-12-01'),
    ).toBe('future')
    expect(
      issues(financeTransferRecordDialogSchema, 'dueOn', today),
    ).toBeUndefined()
    expect(
      issues(financeAlvaraRecordDialogSchema, 'receivedOn', '2026-12-01'),
    ).toBe('future')
    expect(
      issues(
        financeClientMoneyRecordDialogSchemas.transfer,
        'dueOn',
        '2026-12-01',
      ),
    ).toBeUndefined()
  })
})

describe('validateFinanceTransfer', () => {
  it('refuses a transfer to the same account', () => {
    expect(
      validateFinanceTransfer({ accountId: 'a', counterpartAccountId: 'a' }),
    ).toEqual({ counterpartAccountId: 'Escolha contas diferentes.' })
    expect(
      validateFinanceTransfer({ accountId: 'a', counterpartAccountId: 'b' }),
    ).toBeNull()
    expect(
      validateFinanceTransfer({ accountId: 'a', counterpartAccountId: null }),
    ).toBeNull()
  })
})

describe('validateFinanceIncomeAnchor', () => {
  it('needs a contract or a case on a lawtech income', () => {
    expect(
      validateFinanceIncomeAnchor({ caseId: null, contractId: null }),
    ).toEqual({ caseId: 'Vincule um contrato ou um caso ou processo.' })
    expect(
      validateFinanceIncomeAnchor({ caseId: null, contractId: 'c1' }),
    ).toBeNull()
    expect(
      validateFinanceIncomeAnchor({ caseId: 'k1', contractId: null }),
    ).toBeNull()
  })
})
