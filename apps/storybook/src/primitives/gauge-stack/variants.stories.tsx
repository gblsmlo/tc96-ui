import { GaugeStack } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import {
  GaugeStackCanvas,
  customColorParts,
  gaugeStackArgs,
} from './gauge-stack-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeStack/Variants',
  component: GaugeStack,
  tags: ['!autodocs'],
  decorators: [GaugeStackCanvas],
  args: gaugeStackArgs,
})

/** When each part stands for a status with a colour of its own. */
export const CustomColors = meta.story({ args: { parts: customColorParts } })
