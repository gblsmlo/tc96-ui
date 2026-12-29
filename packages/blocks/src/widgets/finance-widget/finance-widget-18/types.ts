import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { MonthNavLabels } from '../shared/month-parts'

/** The result of one day. */
export interface FinanceWidget18Day {
  /** What came in minus what went out; below zero is a negative day. */
  amount: number
  /** The day, as `YYYY-MM-DD`; one entry per day. */
  date: string
}

/** Texts of `FinanceWidget18`; every key has an English default. */
export interface FinanceWidget18Labels
  extends WidgetLoadLabels, MonthNavLabels {
  /** Accessible name of the days. */
  days: string
  /** Text shown when no day of the month has an entry. */
  empty: ReactNode
  /** Text beside the result of the month. */
  net: ReactNode
}

/** Props of `FinanceWidget18`. */
export interface FinanceWidget18Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Days with movements, in any order; the ones outside `month` are left out. */
  days: readonly FinanceWidget18Day[]
  /** Intl formatting options for the amounts; its `locale` also writes the dates. Defaults to a currency with no cents. */
  format?: AmountFormatOptions
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget18Labels>
  /** Month on screen, as `YYYY-MM`. */
  month: string
  /** Called with the month (`YYYY-MM`) to show. Without it there are no arrows. */
  onMonthChange?: (month: string) => void
  /** Whether the result of the month shows: beside the title in a wide card, above the days in a narrow one. Defaults to `true`. */
  showNet?: boolean
  /** Card heading; also names the card region. */
  title: ReactNode
  /** First day of the week: `0` for Sunday, `1` for Monday. Defaults to `0`. */
  weekStartsOn?: 0 | 1
}
