import { GaugeRing } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { gaugeRingArgs } from './gauge-ring-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeRing/Sizes',
  component: GaugeRing,
  tags: ['!autodocs'],
  args: gaugeRingArgs,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
