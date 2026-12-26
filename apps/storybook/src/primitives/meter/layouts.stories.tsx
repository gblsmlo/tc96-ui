import { Meter } from '@tc96/primitives/meter'
import preview from '../../../.storybook/preview'
import {
  MeterCanvas,
  MeterWithFooter,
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

/** When the bar leads and the label and figure read as its caption. */
export const LabelAndValueBelowTrack = meta.story({
  render: (args) => <MeterWithFooter {...args} />,
})

/** When the bar alone must say the share, with no line of text around it. */
export const PercentInside = meta.story({
  args: {
    'aria-label': 'Storage used',
    percent: 'inside',
    value: 85,
    variant: 'motion',
  },
})

/** When the bar stays thin and the share rides where the fill ends. */
export const PercentAtTip = meta.story({
  args: {
    'aria-label': 'Storage used',
    percent: 'tip',
    value: 85,
    variant: 'motion',
  },
})
