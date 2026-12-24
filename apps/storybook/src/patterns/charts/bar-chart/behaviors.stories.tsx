import { BarChart, type BarChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { formatRevenue, type Month, revenueArgs } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/BarChart/Behaviors',
  component: BarChart as ComponentType<BarChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: revenueArgs,
})

export const ArrowKeysReadEverySeriesOfAMonth = meta.story({
  play: async ({ canvas, userEvent }) => {
    const chart = canvas.getByRole('img', {
      name: 'Revenue by month and channel',
    })
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await expect(await canvas.findByText('$18,200')).toBeVisible()
    await expect(canvas.getByText('$24,100')).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
})

export const WritesTheTooltipOfTheCaller = meta.story({
  args: {
    formatTooltip: (month, series) =>
      `${series.label} in ${month.label}: ${formatRevenue(series.value(month) ?? 0)}`,
  },
  play: async ({ canvas, userEvent }) => {
    const chart = canvas.getByRole('img', {
      name: 'Revenue by month and channel',
    })
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await expect(
      await canvas.findByText(/Online in Jan: \$18,200/),
    ).toBeVisible()
    await expect(canvas.getByText(/Store in Jan: \$24,100/)).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
})
