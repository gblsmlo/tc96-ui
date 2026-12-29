import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'

export interface StatsLabels extends WidgetLoadLabels {
  empty: ReactNode
  title: string
}

export interface StatsProps
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {}
