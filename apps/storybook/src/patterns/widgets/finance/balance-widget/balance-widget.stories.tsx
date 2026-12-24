import { BalanceWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { balanceWidgetArgs } from './balance-widget-fixtures.tsx'

const meta = preview.meta({
  args: balanceWidgetArgs,
  component: BalanceWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Finance/BalanceWidget',
})

export const Default = meta.story()
