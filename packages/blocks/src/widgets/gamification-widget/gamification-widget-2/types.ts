import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { XpProgress } from '../shared/types'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Texts of `GamificationWidget2`; every key has an English default. */
export interface GamificationWidget2Labels extends WidgetLoadLabels {
  /** Text for the current level. */
  level: (level: number) => ReactNode
  /** Accessible name of the XP meter. */
  meter: (nextLevel: number) => string
  /** Text for the XP left; receives the formatted XP and the next level. */
  remaining: (remaining: string, nextLevel: number) => ReactNode
  /** Caption inside the ring. */
  ring: ReactNode
  /** Text for the total XP; receives the formatted total. */
  total: (total: string) => ReactNode
}

/** Props of `GamificationWidget2`. */
export interface GamificationWidget2Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Intl formatting options for the XP numbers. Defaults to a whole number. */
  format?: AmountFormatOptions
  /** Current level. The skeleton shows until it and `xp` arrive. */
  level?: number
  /** Card heading; also names the card region. */
  title: ReactNode
  /** XP of the current level and in total. */
  xp?: XpProgress
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<GamificationWidget2Labels>
}
