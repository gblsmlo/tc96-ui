import { Gauge } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { GaugeCanvas, gaugeArgs } from './gauge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Gauge/States',
  component: Gauge,
  tags: ['!autodocs'],
  decorators: [GaugeCanvas],
  args: gaugeArgs,
})

/** There is no value yet; the user waits for the first measure. */
export const Empty = meta.story({ args: { empty: true } })

/** There is no value yet; the dashed ring tells it apart from zero. */
export const EmptyRing = meta.story({
  args: { empty: true, variant: 'ring' },
})
