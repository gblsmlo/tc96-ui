import { MetricPill } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { metricPillArgs } from './metric-pill-fixtures.tsx'

const meta = preview.meta({
  args: metricPillArgs,
  component: MetricPill,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Shared/MetricPill/Variants',
})

/** For the figure that matters most in the row. */
export const Primary = meta.story({ args: { tone: 'primary' } })

/** For a figure that is going well. */
export const Success = meta.story({ args: { tone: 'success' } })

/** For a figure that asks for attention. */
export const Warning = meta.story({ args: { tone: 'warning' } })
