import { MetricPill } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { metricPillArgs } from './metric-pill-fixtures.tsx'

const meta = preview.meta({
  args: metricPillArgs,
  component: MetricPill,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Shared/MetricPill',
})

export const Default = meta.story()
