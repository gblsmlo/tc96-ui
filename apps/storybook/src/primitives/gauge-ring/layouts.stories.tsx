import { GaugeRing } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { RingBesideText, gaugeRingArgs } from './gauge-ring-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeRing/Layouts',
  component: GaugeRing,
  tags: ['!autodocs'],
  args: gaugeRingArgs,
})

/** When the value is written next to the ring, as in a list row. */
export const BesideText = meta.story({
  render: (args) => <RingBesideText {...args} />,
})

/** When the value is written in the middle, to save the width of a label. */
export const ValueInside = meta.story({
  args: {
    children: <span className="font-medium text-xs tabular-nums">30%</span>,
  },
})
