import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** Payment state of an invoice; each maps to a badge variant. */
export type SettingsAccount3InvoiceStatus = 'paid' | 'pending' | 'failed'

/** One row of the invoices table. */
export interface SettingsAccount3Invoice {
  /** Invoice total, formatted with `currency` and `locale`. */
  amount: number
  /** Invoice date, already formatted for display. */
  date: string
  /** Identifies the invoice in the callbacks. */
  id: string
  /** Payment state shown as a badge. */
  status: SettingsAccount3InvoiceStatus
}

/** The texts of the block; every key has an English default. */
export interface SettingsAccount3Labels extends SettingsLoadLabels {
  columnActions: string
  columnAmount: string
  columnDate: string
  columnStatus: string
  description: string
  download: (date: string) => string
  emptyDescription: string
  emptyTitle: string
  statuses: Record<SettingsAccount3InvoiceStatus, string>
  title: string
}

/** Props of SettingsAccount3. */
export interface SettingsAccount3Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** ISO 4217 currency code used to format amounts. Defaults to `BRL`. */
  currency?: string
  /** The invoices table rows. An empty list shows the empty state. */
  invoices: SettingsAccount3Invoice[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAccount3Labels>
  /** BCP 47 locale used to format amounts. Defaults to `en-US`. */
  locale?: string
  /**
   * Called with the invoice id when its download button is clicked. Without it
   * the buttons are not rendered.
   */
  onDownload?: (invoiceId: string) => void
}
