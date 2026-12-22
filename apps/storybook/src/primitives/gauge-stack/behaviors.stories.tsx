import { GaugeStack } from '@tc96/primitives/gauge'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  GaugeStackCanvas,
  emptyAndNegativeParts,
  gaugeStackArgs,
} from './gauge-stack-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeStack/Behaviors',
  component: GaugeStack,
  tags: ['!autodocs'],
  decorators: [GaugeStackCanvas],
  args: gaugeStackArgs,
})

export const NamesEachPartByItsLabel = meta.story({
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Subscribers by plan' })
    await expect(list).toBeVisible()
    const labels = canvas
      .getAllByRole('listitem')
      .map((part) => part.textContent)
    await expect(labels).toEqual(['Free 58%', 'Pro 31%', 'Team 11%'])
  },
})

export const GrowsEachPartByItsValue = meta.story({
  play: async ({ canvas }) => {
    const widths = canvas
      .getAllByRole('listitem')
      .map((part) => part.getBoundingClientRect().width)
    await expect(widths).toEqual([...widths].sort((a, b) => b - a))
    await expect(widths[0]).toBeGreaterThan(widths[1] ?? Number.NaN)
  },
})

export const GivesANegativeValueNoShare = meta.story({
  args: { parts: emptyAndNegativeParts },
  play: async ({ canvas }) => {
    const [, , , zero, negative] = canvas
      .getAllByRole('listitem')
      .map((part) => part.getBoundingClientRect().width)
    await expect(negative).toBe(zero)
  },
})
