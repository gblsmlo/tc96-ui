import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '@tc96/patterns/widgets/shared/expandable-list'
import type { WidgetTone } from '@tc96/patterns'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** One invoice status with its total. */
export interface InvoiceStatus {
  /** Number of invoices in the status. */
  count?: number
  /** Stable key of the status. */
  id: string
  /** Status name. */
  label: string
  /** Color of the status in the bar and in the list. */
  tone: WidgetTone
  /** Total amount of the invoices in the status. */
  value: number
}

/** Texts of `FinanceWidget3`; every key has an English default. */
export interface FinanceWidget3Labels extends WidgetLoadLabels {
  /** Formats the invoice count of a status. */
  count: (count: number) => ReactNode
  /** Text shown when there are no statuses. */
  empty: ReactNode
  /** Caption above the total. */
  total: ReactNode
}

/** Props of `FinanceWidget3`. */
export interface FinanceWidget3Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Collapse settings of the status list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the amounts; its `locale` also writes the shares read by screen readers. */
  format?: AmountFormatOptions
  /** Statuses in display order. */
  statuses: readonly InvoiceStatus[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget3Labels>
}
