import { CategoryBarChart, type CategoryBarChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { type Channel, channels, channelsArgs } from '../fixtures/channels'

const meta = preview.meta({
  title: 'Patterns/Charts/CategoryBarChart/Behaviors',
  component: CategoryBarChart as ComponentType<CategoryBarChartProps<Channel>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: channelsArgs,
})

export const WritesTheValueBesideEachBar = meta.story({
  play: async ({ canvas }) => {
    for (const value of ['$212,500', '$176,900', '$84,300', '$21,700'])
      await expect(canvas.getByText(value)).toBeVisible()
  },
})

export const GrowsWithTheNumberOfCategories = meta.story({
  render: (args) => (
    <>
      <CategoryBarChart {...args} ariaLabel="Four channels" />
      <CategoryBarChart
        {...args}
        ariaLabel="Two channels"
        data={channels.slice(0, 2)}
      />
    </>
  ),
  play: async ({ canvas }) => {
    const heightOf = (name: string) =>
      canvas.getByRole('img', { name }).getBoundingClientRect().height
    await expect(heightOf('Four channels')).toBeGreaterThan(
      heightOf('Two channels'),
    )
  },
})

export const ArrowKeysMoveThroughTheCategories = meta.story({
  args: { formatTooltip: (channel) => `Selected: ${channel.name}` },
  play: async ({ canvas, userEvent }) => {
    const chart = canvas.getByRole('img', { name: 'Revenue by channel' })
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await expect(
      await canvas.findByText('Selected: Online store'),
    ).toBeVisible()
    await userEvent.keyboard('{ArrowRight}')
    await expect(await canvas.findByText('Selected: Stores')).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
})
