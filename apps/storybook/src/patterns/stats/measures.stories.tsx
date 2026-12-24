import { MetricWidget } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  DensityComparison,
  densityLabels,
  RevenueChart,
  SizeComparison,
  StatsCanvas,
  statsArgs,
} from './stats-fixtures.tsx'

const meta = preview.meta({
  args: statsArgs,
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Stats/Measures',
})

export const RowPutsTheValueBeforeTheLabel = meta.story({
  args: { layout: 'row' },
  play: async ({ canvas }) => {
    const value = canvas.getByText('$45,231').getBoundingClientRect()
    const label = canvas.getByText('Total revenue').getBoundingClientRect()
    await expect(value.right).toBeLessThanOrEqual(label.left)
    await expect(label.top).toBeLessThan(value.bottom)
  },
})

export const AsideSitsAfterTheValue = meta.story({
  args: { aside: <RevenueChart /> },
  play: async ({ canvas }) => {
    const value = canvas.getByText('$45,231').getBoundingClientRect()
    const chart = canvas.getByRole('img').getBoundingClientRect()
    await expect(chart.width).toBeGreaterThan(0)
    await expect(chart.left).toBeGreaterThanOrEqual(value.right)
    await expect(chart.top).toBeLessThan(
      canvas.getByText('from last month').getBoundingClientRect().bottom,
    )
  },
})

export const LongLabelIsCutBeforeTheTrailing = meta.story({
  args: {
    label: 'Total revenue from recurring and one-time orders in every region',
    trailing: <button type="button">Report</button>,
  },
  play: async ({ canvas }) => {
    const label = canvas.getByText(/^Total revenue/)
    await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth)
    await expect(label.getBoundingClientRect().right).toBeLessThanOrEqual(
      canvas.getByRole('button').getBoundingClientRect().left,
    )
  },
})

export const SmallIsShorterThanDefault = meta.story({
  play: async ({ canvas }) => {
    const heightOf = (name: string) =>
      canvas.getByRole('region', { name }).getBoundingClientRect().height
    await expect(heightOf('Small')).toBeLessThan(heightOf('Default'))
  },
  render: (args) => <SizeComparison {...args} />,
})

export const EachDensityIsTallerThanTheLast = meta.story({
  play: async ({ canvas }) => {
    const heightOf = (name: string) =>
      canvas.getByRole('region', { name }).getBoundingClientRect().height
    const medium = heightOf(densityLabels.medium)
    await expect(heightOf(densityLabels.compact)).toBeLessThan(medium)
    await expect(heightOf(densityLabels.comfortable)).toBeGreaterThan(medium)
  },
  render: (args) => <DensityComparison {...args} />,
})
