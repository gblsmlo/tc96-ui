import { LineChart, type LineChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  type Month,
  months,
  monthsWithGap,
  revenueArgs,
  singleSeries,
} from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/LineChart/Behaviors',
  component: LineChart as ComponentType<LineChartProps<Month>>,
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
    await userEvent.keyboard('{ArrowRight}')
    await expect(await canvas.findByText('$19,400')).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
})

export const LeavesAMissingValueOutOfTheTooltip = meta.story({
  args: { data: monthsWithGap.slice(3) },
  play: async ({ canvas, userEvent }) => {
    const chart = canvas.getByRole('img', {
      name: 'Revenue by month and channel',
    })
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await expect(await canvas.findByText('$21,200')).toBeVisible()
    await expect(canvas.queryByText('Online')).not.toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
  },
})

export const KeepsMonthsWithTheSameLabelApart = meta.story({
  args: {
    data: months.slice(0, 2).map((month) => ({ ...month, label: 'Q1' })),
    series: singleSeries,
  },
  play: async ({ canvas, userEvent }) => {
    const chart = canvas.getByRole('img', {
      name: 'Revenue by month and channel',
    })
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await expect(await canvas.findByText('$18,200')).toBeVisible()
    await userEvent.keyboard('{ArrowRight}')
    await expect(await canvas.findByText('$19,400')).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
})
