import { Gauge } from '@tc96/primitives/gauge'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  GaugeCanvas,
  GaugeSizeSteps,
  GaugesPastTheRange,
  ZeroAndEmptyGauges,
  gaugeArgs,
} from './gauge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Gauge/Behaviors',
  component: Gauge,
  tags: ['!autodocs'],
  decorators: [GaugeCanvas],
  args: gaugeArgs,
})

export const ReportsItsValueOnACustomRange = meta.story({
  args: { max: 200, value: 50 },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole('meter', { name: 'Storage used' })
    await expect(meter).toHaveAttribute('aria-valuemax', '200')
    await expect(meter).toHaveAttribute('aria-valuenow', '50')
  },
})

export const ClampsItsValueToTheRange = meta.story({
  render: (args) => <GaugesPastTheRange {...args} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('meter', { name: 'Over' })).toHaveAttribute(
      'aria-valuenow',
      '100',
    )
    await expect(canvas.getByRole('meter', { name: 'Under' })).toHaveAttribute(
      'aria-valuenow',
      '0',
    )
  },
})

export const TellsZeroApartFromEmpty = meta.story({
  args: { variant: 'ring' },
  render: (args) => <ZeroAndEmptyGauges {...args} />,
  play: async ({ canvas }) => {
    const circles = (name: string) =>
      canvas.getByRole('meter', { name }).querySelectorAll('circle')
    await expect(circles('Zero')).toHaveLength(2)
    await expect(circles('Empty')).toHaveLength(1)
  },
})

export const DrawsNoFillOnAnEmptyBar = meta.story({
  args: { empty: true },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole('meter', { name: 'Storage used' })
    await expect(
      meter.querySelector('[data-slot="gauge-indicator"]'),
    ).toBeNull()
  },
})

export const FillsItsSegmentsByItsShareOfTheRange = meta.story({
  args: { max: 252, segments: 30, value: 198, variant: 'segmented' },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole('meter', { name: 'Storage used' })
    await expect(
      meter.querySelectorAll('[data-slot="gauge-segment"]'),
    ).toHaveLength(30)
    await expect(
      meter.querySelectorAll('[data-slot="gauge-segment"][data-filled="true"]'),
    ).toHaveLength(24)
  },
})

export const CentersItsContentInTheRing = meta.story({
  args: { children: <span>64%</span>, variant: 'ring' },
  play: async ({ canvas }) => {
    const ring = canvas
      .getByRole('meter', { name: 'Storage used' })
      .getBoundingClientRect()
    const content = canvas.getByText('64%').getBoundingClientRect()
    await expect(content.x + content.width / 2).toBeCloseTo(
      ring.x + ring.width / 2,
      0,
    )
    await expect(content.y + content.height / 2).toBeCloseTo(
      ring.y + ring.height / 2,
      0,
    )
  },
})

export const GrowsThickerWithEachSize = meta.story({
  render: (args) => <GaugeSizeSteps {...args} />,
  play: async ({ canvas }) => {
    const heights = ['Small', 'Default', 'Large'].map(
      (name) =>
        canvas.getByRole('meter', { name }).getBoundingClientRect().height,
    )
    await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
  },
})

export const GrowsWiderWithEachSizeAsARing = meta.story({
  args: { variant: 'ring' },
  render: (args) => <GaugeSizeSteps {...args} />,
  play: async ({ canvas }) => {
    const widths = ['Small', 'Default', 'Large'].map(
      (name) =>
        canvas.getByRole('meter', { name }).getBoundingClientRect().width,
    )
    await expect(widths).toEqual([...new Set(widths)].sort((a, b) => a - b))
  },
})
