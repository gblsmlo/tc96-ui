import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { MonthNavLabels } from '../shared/month-parts'

/** A category of the bills, with the color that ties a bill to the legend. */
export interface FinanceWidget19Category {
  /** Any CSS color. Defaults to the theme palette `--chart-1` to `--chart-5`, by position. */
  color?: string
  /** Stable key of the category. */
  id: string
  /** Name of the category. */
  label: string
}

/** One bill to pay. */
export interface FinanceWidget19Bill {
  /** What the bill costs. */
  amount: number
  /** Id of its category. */
  categoryId: string
  /** Day of the payment, as `YYYY-MM-DD`. */
  date: string
  /** Stable key of the bill. */
  id: string
  /** Name of the bill. */
  name: string
}

/** `bills` writes the bills in the days of a wide card; `dots` draws only the dots of their categories at any width. */
export type FinanceWidget19Display = 'bills' | 'dots'

/** Texts of `FinanceWidget19`; every key has an English default. */
export interface FinanceWidget19Labels
  extends WidgetLoadLabels, MonthNavLabels {
  /** Accessible name of the legend. */
  categories: string
  /** Text shown when the month has no bill. */
  empty: ReactNode
  /** Text beside the total of the month. */
  total: ReactNode
}

/** Props of `FinanceWidget19`. */
export interface FinanceWidget19Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Bills in display order; the ones outside `month` are left out. */
  bills: readonly FinanceWidget19Bill[]
  /** Categories in legend order; the legend shows the ones with a bill in the month. */
  categories: readonly FinanceWidget19Category[]
  /** How a day shows its bills. A narrow card always draws dots. Defaults to `bills`. */
  display?: FinanceWidget19Display
  /** Intl formatting options for the amounts; its `locale` also writes the dates. Defaults to a currency with no cents. */
  format?: AmountFormatOptions
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget19Labels>
  /** Month on screen, as `YYYY-MM`. */
  month: string
  /** Called with the month (`YYYY-MM`) to show. Without it there are no arrows. */
  onMonthChange?: (month: string) => void
  /** Whether the total of the month shows: beside the title in a wide card, above the days in a narrow one. Defaults to `true`. */
  showTotal?: boolean
  /** Card heading; also names the card region. */
  title: ReactNode
  /** First day of the week: `0` for Sunday, `1` for Monday. Defaults to `0`. */
  weekStartsOn?: 0 | 1
}
