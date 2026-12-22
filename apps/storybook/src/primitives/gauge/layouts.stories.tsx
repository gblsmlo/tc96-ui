import { Gauge } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { GaugeCanvas, gaugeArgs } from './gauge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Gauge/Layouts',
  component: Gauge,
  tags: ['!autodocs'],
  decorators: [GaugeCanvas],
  args: gaugeArgs,
})

/** When the exact figure has to be read along with the ring. */
export const ValueInsideRing = meta.story({
  args: {
    children: <span className="font-medium text-xs tabular-nums">64%</span>,
    variant: 'ring',
  },
})
