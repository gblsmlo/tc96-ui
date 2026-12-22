import { Meter } from '@tc96/primitives/meter'
import preview from '../../../.storybook/preview'
import {
  MeterCanvas,
  MeterWithValueBesideTrack,
  MeterWithoutTrack,
  meterArgs,
} from './meter-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Meter/Layouts',
  component: Meter,
  tags: ['!autodocs'],
  decorators: [MeterCanvas],
  args: meterArgs,
})

/** When the text around the meter already says what it measures. */
export const WithoutLabelAndValue = meta.story({
  args: { 'aria-label': 'Storage used' },
})

/** When the figure is enough and the bar would add noise. */
export const WithoutTrack = meta.story({
  render: (args) => <MeterWithoutTrack {...args} />,
})

/** When rows are tight and the figure reads at the end of the bar. */
export const ValueBesideTrack = meta.story({
  render: (args) => <MeterWithValueBesideTrack {...args} />,
})
