import { DonutChart, type DonutChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { type Channel, channelsArgs } from '../fixtures/channels'

const meta = preview.meta({
  title: 'Patterns/Charts/DonutChart/Behaviors',
  component: DonutChart as ComponentType<DonutChartProps<Channel>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: channelsArgs,
})

export const ArrowKeysReadSlicesFromLeftToRight = meta.story({
  play: async ({ canvas, userEvent }) => {
    const chart = canvas.getByRole('img', { name: 'Revenue by channel' })
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await expect(await canvas.findByText('$84,300')).toBeVisible()
    await userEvent.keyboard('{ArrowRight}')
    await expect(await canvas.findByText('$176,900')).toBeVisible()
    await userEvent.keyboard('{ArrowRight}')
    await expect(await canvas.findByText('$21,700')).toBeVisible()
    await userEvent.keyboard('{ArrowRight}')
    await expect(await canvas.findByText('$212,500')).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
})
