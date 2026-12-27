import type { ComponentProps, ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type {
  ContactDealsItem,
  ContactDealsProps,
  ContactDealsStat,
} from '../shared/types'

/** Kind of interaction with the contact. */
export type CrmWidget8Kind = 'calls' | 'meetings' | 'messages' | 'tasks'

export type CrmWidget8Item = ContactDealsItem
export type CrmWidget8Stat = ContactDealsStat

/** Interactions with the contact in one period, counted by kind. */
export interface CrmWidget8Period extends Record<CrmWidget8Kind, number> {
  /** Axis and tooltip label of the period. */
  label: string
}

/** Texts of `CrmWidget8`; every key has an English default. */
export interface CrmWidget8Labels extends WidgetLoadLabels {
  /** Text of the button under the deals. */
  action: string
  /** Accessible name of the filter button while kinds are chosen, from their number. */
  activeFilters: (count: number) => string
  calls: string
  /** Accessible name of the chart. */
  chart: string
  /** Command that shows every kind again. */
  clearFilters: string
  /** Text shown in place of the chart when there are no interactions. */
  empty: ReactNode
  /** Accessible name of the filter button. */
  filter: string
  /** Accessible name of the list of deals. */
  items: string
  meetings: string
  messages: string
  /** Accessible name of the strip of figures. */
  stats: string
  tasks: string
}

/** Props of `CrmWidget8`. */
export interface CrmWidget8Props
  extends
    Omit<ComponentProps<'div'>, 'children' | 'title'>,
    Pick<ContactDealsProps, 'currency' | 'items' | 'locale' | 'stats'>,
    WidgetLoadProps {
  /** Icon of the button. Defaults to a chat bubble. */
  actionIcon?: ReactNode
  /** Chart height in pixels. Defaults to 160. */
  height?: number
  /** Kinds the chart shows; every kind when empty. */
  kindFilter?: readonly CrmWidget8Kind[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget8Labels>
  /** Called by the button under the deals. */
  onAction: () => void
  /** Called with the chosen kinds; without it there is no filter button. */
  onKindFilterChange?: (kinds: CrmWidget8Kind[]) => void
  /** Periods in chart order. */
  periods: readonly CrmWidget8Period[]
  /** Card heading; also names the card region. */
  title: ReactNode
}
