import { WidgetPeriodToggle } from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import {
  BalanceByPeriod,
  widgetPeriodToggleArgs,
} from './widget-period-toggle-fixtures.tsx'

const meta = preview.meta({
  args: { ...widgetPeriodToggleArgs, onValueChange: fn() },
  component: WidgetPeriodToggle,
  decorators: [WidgetCanvas],
  render: ({ onValueChange }) => (
    <BalanceByPeriod {...(onValueChange ? { onValueChange } : {})} />
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Shared/WidgetPeriodToggle/Behaviors',
})

export const KeepsOnePeriodWhenTheActiveOneIsClicked = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const year = canvas.getByRole('button', { name: 'Year' })
    await userEvent.click(year)
    await userEvent.click(year)
    await expect(year).toHaveAttribute('aria-pressed', 'true')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith('year')
  },
})
