import { Gauge } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { GaugeCanvas, GaugeSizeSamples, gaugeArgs } from './gauge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Gauge/Sizes',
  component: Gauge,
  tags: ['!autodocs'],
  decorators: [GaugeCanvas],
  args: gaugeArgs,
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <GaugeSizeSamples {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
