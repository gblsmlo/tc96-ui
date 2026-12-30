import type { BarChartProps } from '@tc96/patterns'
import type { Month } from '../fixtures/months'

export const barChartControls = {
  include: [
    'stacked',
    'showValueAxis',
    'height',
    'ariaLabel',
  ] satisfies (keyof BarChartProps<Month>)[],
}
