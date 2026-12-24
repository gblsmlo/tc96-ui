import { ScatterChart, type ScatterChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { type Account, accounts } from '../fixtures/accounts'
import { accountsArgs } from './scatter-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ScatterChart/Behaviors',
  component: ScatterChart as ComponentType<ScatterChartProps<Account>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: { ...accountsArgs, onFocusChange: fn() },
})

export const FocusReturnsTheAccountRow = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('img', { name: 'Account retention by monthly revenue' }),
    ).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(args.onFocusChange).toHaveBeenCalled())
    await expect(accounts).toContain(
      (args.onFocusChange as ReturnType<typeof fn>).mock.lastCall?.[0],
    )
  },
})

export const TooltipListsEachMeasureWithoutAFormat = meta.story({
  args: { formatTooltip: undefined },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('img', { name: 'Account retention by monthly revenue' }),
    ).toHaveFocus()
    await expect(await canvas.findByText('1,200')).toBeVisible()
    await expect(canvas.getByText('0.61')).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
})
