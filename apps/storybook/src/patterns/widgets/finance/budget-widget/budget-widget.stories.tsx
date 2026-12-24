import { BudgetWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { budgetWidgetArgs } from './budget-widget-fixtures.tsx'

const meta = preview.meta({
  args: budgetWidgetArgs,
  component: BudgetWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Finance/BudgetWidget',
})

export const Default = meta.story()
