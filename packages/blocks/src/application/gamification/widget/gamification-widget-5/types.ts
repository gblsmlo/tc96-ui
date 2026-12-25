import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '@tc96/patterns/widgets/shared/expandable-list'
import type { Quest } from '../shared/types'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Texts of `GamificationWidget5`; every key has an English default. */
export interface GamificationWidget5Labels extends WidgetLoadLabels {
  /** Badge text of a done quest. */
  done: ReactNode
  /** Text shown when there are no quests. */
  empty: ReactNode
}

/** Props of `GamificationWidget5`. */
export interface GamificationWidget5Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header; replaces `description`. */
  action?: ReactNode
  /** Summary shown at the end of the header, such as the done count. */
  description?: ReactNode
  /** Icon color of a done quest. Defaults to `var(--success-foreground)`. */
  doneColor?: string
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Quests; pending ones are listed before the done ones. */
  quests: readonly Quest[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<GamificationWidget5Labels>
}
