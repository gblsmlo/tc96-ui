import type { FinanceInvoiceState } from '../shared/finance-invoices'
import type { FinanceRecordBase } from '../shared/types'

/** One credit card of a person or of a house, as `Finance8` takes it. A card is not an account: it has a limit and an invoice, no balance. */
export interface CreditCard extends FinanceRecordBase {
  /** The card left daily use. Archive shows on a card that is not archived, Unarchive on one that is. */
  archived?: boolean
  /** The network of the card, as it is written on it: Visa, Mastercard, Elo. */
  brand: string
  /** The card offers Archive or Unarchive. Absent means no. */
  canArchive?: boolean
  /** The card offers Edit. Absent means no. */
  canEdit?: boolean
  /** The card offers Pay invoice. Absent means no. */
  canPay?: boolean
  /** Day the invoice closes, as `YYYY-MM-DD`: a purchase on that day or after it goes to the next one. */
  closesOn: string
  /** Day the invoice is due, as `YYYY-MM-DD`. */
  dueOn: string
  /** Id of the person the card belongs to, among `catalogs.holders`; `null` for a card with no holder set. */
  holderId: string | null
  /** Total of the invoice to act on, in integer cents. */
  invoiceCents: number
  /** Where that invoice stands. */
  invoiceState: FinanceInvoiceState
  /** The last four digits of the card. */
  lastFour: string
  /** The limit of the card, in integer cents. */
  limitCents: number
  /** Every purchase not paid yet, the installments of the next months included, in integer cents. */
  usedCents: number
}

/** A card as `finance8Definition` lists it: every boolean its actions read is set. */
export interface CreditCardRow extends CreditCard {
  archived: boolean
  canArchive: boolean
  canEdit: boolean
  canPay: boolean
}
