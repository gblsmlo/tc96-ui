import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'

/** One destination of the money of the month. */
export interface FinanceWidget12Part {
  /** Amount of the part; the height of its row follows it. */
  amount: number
  /** When true, the part is drawn in the main color; use it for one part. */
  highlighted?: boolean
  /** Stable key of the part. */
  id: string
  /** Name of the part. */
  label: string
}

/** Texts of `FinanceWidget12`; every key has an English default. */
export interface FinanceWidget12Labels extends WidgetLoadLabels {
  /** Text shown when there are no parts. */
  empty: ReactNode
}

/** Props of `FinanceWidget12`. */
export interface FinanceWidget12Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link. */
  action?: ReactNode
  /** Intl formatting options for the amounts. Defaults to a currency with no cents. */
  format?: AmountFormatOptions
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget12Labels>
  /** Parts of the month in display order; the total is their sum. */
  parts: readonly FinanceWidget12Part[]
  /** Card heading; also names the card region. */
  title: ReactNode
}
