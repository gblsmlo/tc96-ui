import { GaugeStack } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { GaugeStackCanvas, gaugeStackArgs } from './gauge-stack-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeStack/Sizes',
  component: GaugeStack,
  tags: ['!autodocs'],
  decorators: [GaugeStackCanvas],
  args: gaugeStackArgs,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
