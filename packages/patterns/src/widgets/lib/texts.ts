import type { TrendIndicatorLabels } from '../shared/trend-indicator'
import type { WidgetLoadLabels } from '../shared/widget'
export { widgets as defaultWidgetTexts } from '@tc96/locales/en/patterns/widgets'

export interface WidgetTexts {
  activities: string
  filterActivities: string
  load: Required<WidgetLoadLabels>
  noActivities: string
  people: string
  period: string
  trend: TrendIndicatorLabels
  viewAll: (hidden: number) => string
  viewLess: string
}
