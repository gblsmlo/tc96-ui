import { CashFlowWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { cashFlowWidgetArgs } from './cash-flow-widget-fixtures.tsx'

const meta = preview.meta({
  args: cashFlowWidgetArgs,
  component: CashFlowWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Finance/CashFlowWidget',
})

export const Default = meta.story()
