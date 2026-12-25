import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { AvatarStackPerson } from '@tc96/patterns/widgets/shared/avatar-stack'
import type { WidgetExpandProps } from '@tc96/patterns/widgets/shared/expandable-list'
import type { WidgetTone } from '@tc96/patterns'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Stage badge of a deal. */
export interface DealStage {
  /** Badge text. */
  label: ReactNode
  /** Badge color. Defaults to `info`. */
  tone?: WidgetTone
}

/** A sales deal listed in `CrmWidget3`. */
export interface Deal {
  /** Secondary information, such as the expected close date. */
  meta?: ReactNode
  /** Company the deal is with. */
  company?: ReactNode
  /** Leading icon or logo. */
  icon?: ReactNode
  /** Stable key of the deal. */
  id: string
  /** Deal name. */
  name: ReactNode
  /** Person in charge of the deal. */
  owner?: AvatarStackPerson
  /** Current stage, shown as a badge. */
  stage?: DealStage
  /** Deal amount. */
  value: number
}

/** Props of `DealList`. */
export interface DealListProps extends ComponentProps<'ul'> {}

/** Props of `DealListItem`. */
export interface DealListItemProps extends Omit<
  ComponentProps<'li'>,
  'children' | 'title'
> {
  /** Secondary information, such as the expected close date. */
  meta?: ReactNode
  /** Company the deal is with. */
  company?: ReactNode
  /** Intl formatting options for the value. */
  format?: AmountFormatOptions
  /** Leading icon or logo. */
  icon?: ReactNode
  /** Deal name. */
  name: ReactNode
  /** Person in charge of the deal. */
  owner?: AvatarStackPerson
  /** Accessible name of the owner avatar. Defaults to `Owner`. */
  ownerLabel?: string
  /** Current stage, shown as a badge. */
  stage?: DealStage
  /** Deal amount. */
  value: number
}

/** Texts of `CrmWidget3`; every key has an English default. */
export interface CrmWidget3Labels extends WidgetLoadLabels {
  /** Text shown when there are no deals. */
  empty: ReactNode
  /** Accessible name of the list. Defaults to the title when it is a string, else `Deals`. */
  list?: string
  /** Accessible name of each owner avatar. */
  owner: string
}

/** Props of `CrmWidget3`. */
export interface CrmWidget3Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Deals in display order. */
  deals: readonly Deal[]
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the deal values. */
  format?: AmountFormatOptions
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget3Labels>
}
