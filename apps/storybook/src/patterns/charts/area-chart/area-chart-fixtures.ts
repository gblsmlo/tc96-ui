import type { AreaChartProps } from '@tc96/patterns'
import type { Month } from '../fixtures/months'

export const areaChartControls = {
  include: [
    'stacked',
    'baseline',
    'showValueAxis',
    'height',
    'ariaLabel',
  ] satisfies (keyof AreaChartProps<Month>)[],
}
