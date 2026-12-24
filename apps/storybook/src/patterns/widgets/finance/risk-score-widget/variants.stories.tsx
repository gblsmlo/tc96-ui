import { RiskScoreWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { riskScoreWidgetArgs } from './risk-score-widget-fixtures.tsx'

const meta = preview.meta({
  args: riskScoreWidgetArgs,
  component: RiskScoreWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Finance/RiskScoreWidget/Variants',
})

/** For a score in the range the caller calls risky. */
export const Warning = meta.story({ args: { tone: 'warning' } })

/** For a score in the range the caller calls bad. */
export const Destructive = meta.story({ args: { tone: 'destructive' } })

/** For a score that is neither good nor bad. */
export const Info = meta.story({ args: { tone: 'info' } })
