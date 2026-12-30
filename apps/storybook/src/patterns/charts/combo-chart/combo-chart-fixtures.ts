import type { ComboChartProps } from '@tc96/patterns'
import type { Month } from '../fixtures/months'

export const comboChartControls = {
  include: [
    'stacked',
    'showValueAxis',
    'height',
    'ariaLabel',
  ] satisfies (keyof ComboChartProps<Month>)[],
}
