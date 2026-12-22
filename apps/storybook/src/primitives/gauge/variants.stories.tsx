import { Gauge } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { GaugeCanvas, GaugeTones, gaugeArgs } from './gauge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Gauge/Variants',
  component: Gauge,
  tags: ['!autodocs'],
  decorators: [GaugeCanvas],
  args: gaugeArgs,
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <GaugeTones {...args} />,
})

/** When the range is read as a number of steps. */
export const Segmented = meta.story({ args: { variant: 'segmented' } })

/** When the gauge has to fit a card corner or a table cell. */
export const Ring = meta.story({ args: { variant: 'ring' } })

/** For a measure that carries no status, in the colour of the text. */
export const Foreground = meta.story({ args: { tone: 'foreground' } })

/** For a level that is good news. */
export const Success = meta.story({ args: { tone: 'success' } })

/** For a level that needs attention soon. */
export const Warning = meta.story({ args: { tone: 'warning' } })

/** For a level that needs action now. */
export const Destructive = meta.story({ args: { tone: 'destructive' } })

/** For a level that only informs. */
export const Info = meta.story({ args: { tone: 'info' } })

/** For a colour the tones do not cover, such as the one of a data series. */
export const CustomColor = meta.story({
  args: { color: 'rgb(37, 99, 235)' },
})
