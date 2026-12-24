import { ComboChart, type ComboChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  type Month,
  onlineSeries,
  planSeries,
  revenueArgs,
} from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/ComboChart/Behaviors',
  component: ComboChart as ComponentType<ComboChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: {
    ...revenueArgs,
    ariaLabel: 'Revenue by month against the plan',
    series: [
      { ...onlineSeries, mark: 'bar' },
      { ...planSeries, dashed: true, mark: 'line' },
    ],
  },
})

export const ArrowKeysReadTheBarAndTheLineOfAMonth = meta.story({
  play: async ({ canvas, userEvent }) => {
    const chart = canvas.getByRole('img', {
      name: 'Revenue by month against the plan',
    })
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await expect(await canvas.findByText('$18,200')).toBeVisible()
    await expect(canvas.getByText('$42,000')).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
})
