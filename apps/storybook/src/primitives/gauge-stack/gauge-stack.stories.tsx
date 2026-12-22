import { GaugeStack } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { GaugeStackCanvas, gaugeStackArgs } from './gauge-stack-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeStack',
  component: GaugeStack,
  tags: ['autodocs'],
  decorators: [GaugeStackCanvas],
  args: gaugeStackArgs,
})

export const Default = meta.story()
