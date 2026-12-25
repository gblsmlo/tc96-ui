import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '@tc96/patterns/widgets/shared/expandable-list'
import type { Achievement } from '../shared/types'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Texts of `GamificationWidget1`; every key has an English default. */
export interface GamificationWidget1Labels extends WidgetLoadLabels {
  /** Formats the count shown in the header. */
  count: (unlocked: number, total: number) => ReactNode
  /** Text shown when there are no achievements. */
  empty: ReactNode
  /** Screen reader text of a locked achievement. */
  locked: string
  /** Screen reader text of an unlocked achievement. */
  unlocked: string
}

/** Props of `GamificationWidget1`. */
export interface GamificationWidget1Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Achievements in display order. */
  achievements: readonly Achievement[]
  /** Control shown at the end of the header; replaces the unlocked count. */
  action?: ReactNode
  /**
   * Color of the achievement icons. Defaults to `var(--warning-foreground)`.
   */
  color?: string
  /** Collapse settings of the list. Shows 6 items before collapsing. */
  expand?: WidgetExpandProps
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<GamificationWidget1Labels>
}
