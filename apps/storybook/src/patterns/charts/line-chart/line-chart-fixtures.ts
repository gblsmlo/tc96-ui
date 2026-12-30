import type { LineChartProps } from '@tc96/patterns'
import type { Month } from '../fixtures/months'

export const lineChartControls = {
  include: [
    'showValueAxis',
    'height',
    'ariaLabel',
  ] satisfies (keyof LineChartProps<Month>)[],
}
