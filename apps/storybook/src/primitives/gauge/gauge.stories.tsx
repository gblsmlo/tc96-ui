import { Gauge } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { GaugeCanvas, gaugeArgs } from './gauge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Gauge',
  component: Gauge,
  tags: ['autodocs'],
  decorators: [GaugeCanvas],
  args: gaugeArgs,
})

export const Default = meta.story()
