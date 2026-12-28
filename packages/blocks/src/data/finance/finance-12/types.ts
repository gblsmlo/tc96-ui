import type { FinancePartsOptions, FinanceRecordBase } from '../shared/types'

/** One asset of a portfolio, as `Finance12` takes it. The title is the name of the asset. */
export interface InvestmentHolding extends FinanceRecordBase {
  /** What one unit cost on average, in integer cents. */
  averagePriceCents: number
  /** The row offers Record income. Absent means no. */
  canRecordIncome?: boolean
  /** Id of its class in `classes`. */
  classId: string
  /** What one unit is worth now, in integer cents. */
  priceCents: number
  /** Units held. A fund or a crypto asset holds a fraction. */
  quantity: number
  /** The value now less what was paid, in integer cents. Negative is a loss. */
  returnCents: number
  /** The return over what was paid, as a ratio: `0.0934` is 9.34%. Negative is a loss. */
  returnRatio: number
  /** Share of the portfolio, as a ratio from 0 to 1. */
  share: number
  /** Trading code, such as `PETR4`; `null` when the asset has none. */
  ticker: string | null
  /** What the holding is worth now, in integer cents. */
  valueCents: number
}

/** A holding as `finance12Definition` lists it: the boolean its action reads is set. */
export interface InvestmentHoldingRow extends InvestmentHolding {
  canRecordIncome: boolean
}

/** A class of assets of the portfolio, such as stocks, funds or fixed income: a catalog of the consumer, not a fixed list. */
export interface InvestmentClass {
  id: string
  label: string
  /** Share of the portfolio the class holds, as a ratio from 0 to 1, drawn in its group row. Left out, the row shows none. */
  share?: number
  /** The value of every holding of the class, on every page, in integer cents, drawn in its group row. Left out, the row shows no subtotal: `Finance12` never adds up `records`, which is one page. */
  valueCents?: number
}

export interface Finance12PartsOptions extends FinancePartsOptions {
  /** The classes the block got in `classes`, with the subtotal of each. */
  readonly classes: readonly InvestmentClass[]
}
