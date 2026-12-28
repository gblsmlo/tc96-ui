import { expect, test } from 'bun:test'
import { investmentHoldingRowOf } from './finance-12-definition'
import type { InvestmentHolding } from './types'

const holding: InvestmentHolding = {
  averagePriceCents: 2840,
  classId: 'stocks',
  id: 'itub4',
  priceCents: 3315,
  quantity: 200,
  returnCents: 95_000,
  returnRatio: 0.1673,
  share: 0.077,
  ticker: 'ITUB4',
  title: 'Itaú Unibanco PN',
  valueCents: 663_000,
}

test('a holding offers Record income only when its record says so', () => {
  expect(investmentHoldingRowOf(holding).canRecordIncome).toBe(false)
  expect(
    investmentHoldingRowOf({ ...holding, canRecordIncome: true })
      .canRecordIncome,
  ).toBe(true)
})
