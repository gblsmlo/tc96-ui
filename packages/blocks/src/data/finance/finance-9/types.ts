import type { FinanceInvoiceState } from '../shared/finance-invoices'
import type {
  FinanceInstallment,
  FinancePartsOptions,
  FinanceRecordBase,
} from '../shared/types'

/** One purchase of the invoice on screen, as `Finance9` takes it. */
export interface CardPurchase extends FinanceRecordBase {
  /** What this invoice charges for the purchase, in integer cents: one installment of a purchase paid in parts. */
  amountCents: number
  /** Id of the person who bought, among `catalogs.buyers`; `null` when it is not known. */
  buyerId: string | null
  /** The row offers Dispute purchase. Absent means no. */
  canDispute?: boolean
  /** The category of the purchase can change. Absent means no. */
  canEdit?: boolean
  /** The purchase opens, and `open` reports its id. Absent means no. */
  canOpen?: boolean
  /** Whose the purchase is can change. Absent means no. */
  canShare?: boolean
  /** Id of its category, among `categories`; `null` for a purchase not sorted yet. */
  categoryId: string | null
  /** Day of the purchase, as `YYYY-MM-DD`. */
  day: string
  /** The purchase was disputed with the card: it shows the mark. */
  disputed?: boolean
  /** Which installment this invoice charges; `null` for a purchase paid at once. */
  installment: FinanceInstallment | null
  /** The purchase is shared with the house; `false` keeps it private to who bought. */
  shared: boolean
}

/** One invoice of the card, as the strip above the purchases lists it. */
export interface CardInvoice {
  /** The invoice offers Pay invoice while it is the chosen one. Absent means no. */
  canPay?: boolean
  /** Day it is due, as `YYYY-MM-DD`. */
  dueOn: string
  id: string
  /** The month it belongs to, as `YYYY-MM`. */
  month: string
  /** Where it stands, derived by the consumer from its dates and payments. */
  state: FinanceInvoiceState
  /** Its total, in integer cents. */
  totalCents: number
}

/** Whose a purchase is: shared with the house or private to who bought. */
export type CardPurchaseScope = 'house' | 'private'

export interface Finance9PartsOptions extends FinancePartsOptions {
  /** Id of the invoice whose purchases are on screen; the block passes its `invoiceId`. */
  readonly invoiceId: string | null
  /** The invoices of the card, in the order of the strip; without them the strip is hidden. */
  readonly invoices: readonly CardInvoice[]
}
