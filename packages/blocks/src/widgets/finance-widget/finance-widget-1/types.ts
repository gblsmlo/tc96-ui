import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '../../shared/expandable-list'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'

/** A spending category with its limit. */
export interface BudgetCategory {
  /** Color of the bar and its percent. Defaults to a chart color picked by position. */
  color?: string
  /** Icon shown in a frame before the label. */
  icon?: ReactNode
  /** Stable key of the category. */
  id: string
  /** Category name; also the accessible name of its bar. */
  label: string
  /** Spending limit of the category. */
  limit: number
  /** Amount spent so far; the bar is marked as overspent above the limit. */
  spent: number
}

/** Texts of `FinanceWidget1`; every key has an English default. */
export interface FinanceWidget1Labels extends WidgetLoadLabels {
  /** Text shown when there are no categories. */
  empty: ReactNode
  /** Caption before the total limit, beside the total spent. */
  limit: ReactNode
  /** Caption above the total spent. */
  spent: ReactNode
}

/** Props of `FinanceWidget1`. */
export interface FinanceWidget1Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a `WidgetPeriodToggle`, a link or a menu. */
  action?: ReactNode
  /** Categories in display order. */
  categories: readonly BudgetCategory[]
  /** Collapse settings of the category list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the amounts; its `locale` also writes the shares read by screen readers. */
  format?: AmountFormatOptions
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget1Labels>
}
