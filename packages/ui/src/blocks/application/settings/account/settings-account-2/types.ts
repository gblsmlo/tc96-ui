import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** The current subscription plan. */
export interface SettingsAccount2Plan {
  /** Name shown for the plan. */
  name: string
  /** Monthly price, formatted with `currency` and `locale`. */
  price: number
  /** Renewal date, already formatted for display. */
  renewsOn: string
}

/** One usage metric of the plan, drawn as a gauge. */
export interface SettingsAccount2Usage {
  /** Identifies the usage in the callbacks. */
  id: string
  /** Text shown for the usage. */
  label: string
  /** Maximum of the metric; the gauge is full at this value. */
  limit: number
  /** Unit appended to the used and limit values. */
  unit?: string
  /** Amount used so far. */
  used: number
}

/** Payment state of an invoice; each maps to a badge variant. */
export type SettingsAccount2InvoiceStatus = 'paid' | 'pending' | 'failed'

/** One row of the invoices table. */
export interface SettingsAccount2Invoice {
  /** Invoice total, formatted with `currency` and `locale`. */
  amount: number
  /** Invoice date, already formatted for display. */
  date: string
  /** Identifies the invoice in the callbacks. */
  id: string
  /** Payment state shown as a badge. */
  status: SettingsAccount2InvoiceStatus
}

/** The texts of the block; every key has a pt-BR default. */
export interface SettingsAccount2Labels extends SettingsLoadLabels {
  changePlan: string
  columnActions: string
  columnAmount: string
  columnDate: string
  columnStatus: string
  download: (date: string) => string
  emptyDescription: string
  emptyTitle: string
  invoicesDescription: string
  invoicesTitle: string
  perMonth: string
  planTitle: string
  renewsOn: (date: string) => string
  statuses: Record<SettingsAccount2InvoiceStatus, string>
  title: string
  usage: (used: number, limit: number, unit?: string) => string
  usageTitle: string
}

/** Props of SettingsAccount2. */
export interface SettingsAccount2Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** ISO 4217 currency code used to format amounts. Defaults to `BRL`. */
  currency?: string
  /** The invoices table rows. An empty list shows the empty state. */
  invoices: SettingsAccount2Invoice[]
  /** Overrides the pt-BR texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAccount2Labels>
  /** BCP 47 locale used to format amounts. Defaults to `pt-BR`. */
  locale?: string
  /**
   * Called when the change-plan button is clicked. Without it the button is not
   * rendered.
   */
  onChangePlan?: () => void
  /**
   * Called with the invoice id when its download button is clicked. Without it
   * the buttons are not rendered.
   */
  onDownload?: (invoiceId: string) => void
  /** The current plan shown at the top of the card. */
  plan: SettingsAccount2Plan
  /** The usage metrics of the plan, one gauge each. */
  usage: SettingsAccount2Usage[]
}
