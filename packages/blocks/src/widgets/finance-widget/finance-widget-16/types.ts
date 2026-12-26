import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'

/** A category offered for the expense. */
export interface FinanceWidget16Category {
  /** Icon shown before the label, in the primary color of the theme. */
  icon?: ReactNode
  id: string
  label: string
}

/** An expense that came in without an answer. */
export interface FinanceWidget16Expense {
  amount: number
  /** Category suggested for it; it starts picked. */
  categoryId?: string
  id: string
  name: string
  /** When and how it was paid, written by the app. */
  note?: ReactNode
  /** Whether it is likely shared; the matching answer is drawn as the main one. */
  shared?: boolean
}

/** What the person answered about an expense. */
export interface FinanceWidget16Answer {
  categoryId: string | null
  id: string
  shared: boolean
}

/** Texts of `FinanceWidget16`; every key has an English default. */
export interface FinanceWidget16Labels extends WidgetLoadLabels {
  /** Name of the group of categories. */
  category: string
  /** Text shown when nothing waits for an answer. */
  empty: ReactNode
  /** Answer for an expense of the person. */
  mine: string
  /** How many come after this one, by plural form; `{count}` is the number. */
  next: Readonly<{ one: string; other: string }>
  /** Answer for an expense of the house. */
  shared: string
}

/** Props of `FinanceWidget16`. */
export interface FinanceWidget16Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link. */
  action?: ReactNode
  /** Categories in display order; a handful, the ones used the most first. */
  categories: readonly FinanceWidget16Category[]
  /** Expenses that wait for an answer, the first one on screen; an answered one leaves the screen at once. */
  expenses: readonly FinanceWidget16Expense[]
  /** Intl formatting options for the amount. */
  format?: AmountFormatOptions
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget16Labels>
  /** Called with each answer. */
  onAnswer: (answer: FinanceWidget16Answer) => void
  /** Card heading; also names the card region. */
  title: ReactNode
}
