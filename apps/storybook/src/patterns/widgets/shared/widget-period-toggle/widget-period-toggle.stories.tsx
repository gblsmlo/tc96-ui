import { WidgetPeriodToggle } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import {
  widgetPeriodToggleArgs,
  BalanceByPeriod,
} from './widget-period-toggle-fixtures.tsx'

const meta = preview.meta({
  args: widgetPeriodToggleArgs,
  component: WidgetPeriodToggle,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Shared/WidgetPeriodToggle',
})

export const Default = meta.story({ render: () => <BalanceByPeriod /> })
