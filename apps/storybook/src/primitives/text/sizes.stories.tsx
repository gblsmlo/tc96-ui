import { Text } from '@tc96/primitives/text'
import preview from '../../../.storybook/preview'
import { TextSizeColumn, textArgs } from './text-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Text/Sizes',
  component: Text,
  tags: ['!autodocs'],
  args: textArgs,
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <TextSizeColumn {...args} />,
})

export const ExtraSmall = meta.story({ args: { size: 'xs' } })

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })

export const ExtraLarge = meta.story({ args: { size: 'xl' } })

export const DoubleExtraLarge = meta.story({ args: { size: '2xl' } })

export const TripleExtraLarge = meta.story({ args: { size: '3xl' } })

export const QuadrupleExtraLarge = meta.story({ args: { size: '4xl' } })

export const QuintupleExtraLarge = meta.story({ args: { size: '5xl' } })

export const SextupleExtraLarge = meta.story({ args: { size: '6xl' } })

export const SeptupleExtraLarge = meta.story({ args: { size: '7xl' } })

export const OctupleExtraLarge = meta.story({ args: { size: '8xl' } })
