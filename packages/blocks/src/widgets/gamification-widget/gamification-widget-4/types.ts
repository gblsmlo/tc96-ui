import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'
import type { XpProgress } from '../shared/types'

/** Texts of `GamificationWidget4`; every key has an English default. */
export interface GamificationWidget4Labels extends WidgetLoadLabels {
  /** Screen reader text after the achievement count. */
  achievements: string
  /** Text for the current level. */
  level: (level: number) => ReactNode
  /** Accessible name of the XP meter. */
  meter: (nextLevel: number) => string
  /** Screen reader text after the streak; receives the days. */
  streak: (days: number) => string
  /** Accessible name of the bar. */
  title: string
}

/** Props of `GamificationWidget4`. */
export interface GamificationWidget4Props
  extends
    Omit<ComponentProps<'section'>, 'children' | 'title'>,
    WidgetLoadProps {
  /** Achievement count; the pill is hidden when omitted. */
  achievements?: { total: number; unlocked: number }
  /** Intl formatting options for the XP numbers. Defaults to a whole number. */
  format?: AmountFormatOptions
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<GamificationWidget4Labels>
  /** Current level. The skeleton shows until it and `xp` arrive. */
  level?: number
  /** Days in a row; the pill is hidden when omitted. */
  streakDays?: number
  /** XP of the current level and in total. */
  xp?: XpProgress
}
