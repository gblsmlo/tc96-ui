import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetPerson } from '../../shared/types'

/** A person who shares the expenses of the house. */
export interface FinanceWidget14Person extends WidgetPerson {
  /** What the person paid of the shared expenses. */
  paid: number
  /** What the person should pay, by the agreement of the house. */
  share: number
}

/** A payment that evens two people out. */
export interface FinanceWidget14Transfer {
  amount: number
  /** `id` of the person who pays. */
  fromId: string
  /** `id` of the person who receives. */
  toId: string
}

/** Texts of `FinanceWidget14`; every key has an English default. */
export interface FinanceWidget14Labels extends WidgetLoadLabels {
  /** Text shown when there are no people. */
  empty: ReactNode
  /** Text in place of the payments when nobody owes. */
  even: string
  /** What a person paid; `{paid}` and `{share}` are amounts. */
  paid: string
  /** Text of the button. */
  settle: string
  /** Who pays whom; `{from}` and `{to}` are names. */
  transfer: string
}

/** Props of `FinanceWidget14`. */
export interface FinanceWidget14Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link. */
  action?: ReactNode
  /** Intl formatting options for the amounts. Defaults to a currency with no cents. */
  format?: AmountFormatOptions
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget14Labels>
  /** Called with the payments on screen; without it there is no button. */
  onSettle?: (transfers: readonly FinanceWidget14Transfer[]) => void
  /** People who share the expenses; the payments come from what each one paid and should pay. */
  people: readonly FinanceWidget14Person[]
  /** Card heading; also names the card region. */
  title: ReactNode
}
