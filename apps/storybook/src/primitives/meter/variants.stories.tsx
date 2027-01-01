import { Meter } from '@tc96/primitives/meter'
import preview from '../../../.storybook/preview'
import { LabeledMeter, MeterCanvas, meterArgs } from './meter-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Meter/Variants',
  component: Meter,
  tags: ['!autodocs'],
  decorators: [MeterCanvas],
  args: meterArgs,
})

/** The default motion, for a value still being worked on. */
export const Shimmer = meta.story({
  render: (args) => <LabeledMeter {...args} variant="motion" />,
})

/** For a quiet sign of work, with one band crossing the fill. */
export const Sweep = meta.story({
  render: (args) => (
    <LabeledMeter {...args} variant="motion" motionType="sweep" />
  ),
})

/** For long waits, where only the tip of the fill lights up. */
export const Glow = meta.story({
  render: (args) => (
    <LabeledMeter {...args} variant="motion" motionType="glow" />
  ),
})

/** For a steady task, with stripes that walk toward the end of the fill. */
export const Stripes = meta.story({
  render: (args) => (
    <LabeledMeter {...args} variant="motion" motionType="stripes" />
  ),
})

/** For a process read as a number of steps, with one piece of the bar per step. */
export const Segmented = meta.story({
  args: { max: 5, value: 3 },
  render: (args) => <LabeledMeter {...args} segments={5} variant="segmented" />,
})
