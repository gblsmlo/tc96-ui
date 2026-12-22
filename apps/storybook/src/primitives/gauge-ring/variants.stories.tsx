import { GaugeRing } from '@tc96/primitives/gauge'
import preview from '../../../.storybook/preview'
import { gaugeRingArgs } from './gauge-ring-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/GaugeRing/Variants',
  component: GaugeRing,
  tags: ['!autodocs'],
  args: gaugeRingArgs,
})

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
