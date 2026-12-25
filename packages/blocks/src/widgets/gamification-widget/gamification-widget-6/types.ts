import type { ComponentProps, ReactNode } from 'react'
import type { StreakDay } from '../shared/types'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Texts of `GamificationWidget6`; every key has an English default. */
export interface GamificationWidget6Labels extends WidgetLoadLabels {
  /** Screen reader text of an active day. */
  active: string
  /** Text after the streak; receives the days. */
  days: (days: number) => ReactNode
  /** Text shown when there are no week. */
  empty: ReactNode
  /** Screen reader text of an inactive day. */
  inactive: string
  /** Accessible name of the week list. */
  list: string
  /** Screen reader text of the current day. */
  today: string
  /** Caption above the week. */
  week: ReactNode
}

/** Props of `GamificationWidget6`. */
export interface GamificationWidget6Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /**
   * Color of the icon and of the active days. Defaults to `var(--warning-
   * foreground)`.
   */
  color?: string
  /** Days in a row. */
  days: number
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Days of the week in display order. */
  week: readonly StreakDay[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<GamificationWidget6Labels>
}
