import { GaugeRing } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { gaugeRingArgs } from './gauge-ring-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeRing',
  component: GaugeRing,
  tags: ['autodocs'],
  args: gaugeRingArgs,
})

export const Default = meta.story()
