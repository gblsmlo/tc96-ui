import { TrendIndicator } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { trendIndicatorArgs } from './trend-indicator-fixtures.tsx'

const meta = preview.meta({
  args: trendIndicatorArgs,
  component: TrendIndicator,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Shared/TrendIndicator/Variants',
})

/** For a chart or a dense row, where a badge weighs too much. */
export const Plain = meta.story({ args: { variant: 'plain' } })

/** For a number that should go down, such as a cost: its rise reads as bad. */
export const LowerIsBetter = meta.story({ args: { lowerIsBetter: true } })
