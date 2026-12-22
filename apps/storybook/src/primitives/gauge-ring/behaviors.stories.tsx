import { GaugeRing } from '@tc96/primitives/gauge'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  RingBesideText,
  RingsPastTheTurn,
  gaugeRingArgs,
} from './gauge-ring-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeRing/Behaviors',
  component: GaugeRing,
  tags: ['!autodocs'],
  args: gaugeRingArgs,
})

export const IsHiddenFromAssistiveTechnology = meta.story({
  render: (args) => <RingBesideText {...args} />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryByRole('meter')).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="gauge-ring"]'),
    ).toHaveAttribute('aria-hidden', 'true')
  },
})

export const ClampsARatioAboveOneToAFullRing = meta.story({
  render: (args) => <RingsPastTheTurn {...args} />,
  play: async ({ canvas }) => {
    const offset = (testId: string) =>
      canvas
        .getByTestId(testId)
        .querySelector('[data-slot="gauge-indicator"]')
        ?.getAttribute('stroke-dashoffset')
    await expect(offset('full')).toBe('0')
    await expect(offset('over')).toBe(offset('full'))
  },
})
