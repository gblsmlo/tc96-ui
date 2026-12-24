import { TrendIndicator } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { trendIndicatorArgs } from './trend-indicator-fixtures.tsx'

const meta = preview.meta({
  args: trendIndicatorArgs,
  component: TrendIndicator,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Shared/TrendIndicator',
})

export const Default = meta.story()
