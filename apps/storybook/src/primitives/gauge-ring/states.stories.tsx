import { GaugeRing } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { gaugeRingArgs } from './gauge-ring-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeRing/States',
  component: GaugeRing,
  tags: ['!autodocs'],
  args: gaugeRingArgs,
})

/** There is no value yet; the user waits for the first measure. */
export const Empty = meta.story({ args: { empty: true } })
