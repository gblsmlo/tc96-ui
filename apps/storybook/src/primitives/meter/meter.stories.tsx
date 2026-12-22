import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import preview from '../../../.storybook/preview'
import { LabeledMeter, MeterCanvas, meterArgs } from './meter-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Meter',
  component: Meter,
  subcomponents: { MeterIndicator, MeterLabel, MeterTrack, MeterValue },
  tags: ['autodocs'],
  decorators: [MeterCanvas],
  args: meterArgs,
  render: (args) => <LabeledMeter {...args} />,
})

export const Default = meta.story()
