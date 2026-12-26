import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetPerson } from '../../shared/types'

/** A person with an allowance. */
export interface FinanceWidget15Person extends WidgetPerson {
  /** What is left of the allowance. */
  left: number
  /** The allowance of the period. */
  total: number
}

/** A request that waits for an answer. */
export interface FinanceWidget15Request {
  amount: number
  /** Stable key of the request, given back to `onAnswer`. */
  id: string
  /** Name of who asks. */
  name: string
  /** What the money is for. */
  reason: ReactNode
}

/** Texts of `FinanceWidget15`; every key has an English default. */
export interface FinanceWidget15Labels extends WidgetLoadLabels {
  approve: string
  /** The request; `{name}` is who asks and `{amount}` how much. */
  asked: string
  decline: string
  /** Text shown when there are no people. */
  empty: ReactNode
  /** Under the amount of a person; `{total}` is the allowance. */
  of: string
}

/** Props of `FinanceWidget15`. */
export interface FinanceWidget15Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link. */
  action?: ReactNode
  /** Intl formatting options for the amounts. Defaults to a currency with no cents. */
  format?: AmountFormatOptions
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget15Labels>
  /** Called with the `id` of the request and the answer; without it the request has no buttons. */
  onAnswer?: (id: string, approved: boolean) => void
  /** People in display order. */
  people: readonly FinanceWidget15Person[]
  /** The one request that waits for an answer. */
  request?: FinanceWidget15Request
  /** Card heading; also names the card region. */
  title: ReactNode
}
