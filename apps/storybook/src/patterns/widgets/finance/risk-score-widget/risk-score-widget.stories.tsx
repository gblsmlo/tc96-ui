import { RiskScoreWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { riskScoreWidgetArgs } from './risk-score-widget-fixtures.tsx'

const meta = preview.meta({
  args: riskScoreWidgetArgs,
  component: RiskScoreWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Finance/RiskScoreWidget',
})

export const Default = meta.story()
