import { AreaChart, type AreaChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { type Month, revenueArgs, singleSeries } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/AreaChart/Behaviors',
  component: AreaChart as ComponentType<AreaChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: { ...revenueArgs, series: singleSeries },
})

export const StackedTooltipReadsTheValueOfEachPart = meta.story({
  args: { series: revenueArgs.series, stacked: true },
  play: async ({ canvas, userEvent }) => {
    const chart = canvas.getByRole('img', {
      name: 'Revenue by month and channel',
    })
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await expect(await canvas.findByText('$18,200')).toBeVisible()
    await expect(canvas.getByText('$24,100')).toBeVisible()
    await expect(canvas.queryByText('$42,300')).not.toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
  },
})
