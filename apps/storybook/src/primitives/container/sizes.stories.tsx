import { Container } from '@tc96/primitives/container'
import preview from '../../../.storybook/preview'
import {
  ContainerCanvas,
  ContainerSizeColumn,
  containerArgs,
} from './container-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Container/Sizes',
  component: Container,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [ContainerCanvas],
  args: containerArgs,
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <ContainerSizeColumn {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Medium = meta.story({ args: { size: 'md' } })

export const ExtraLarge = meta.story({ args: { size: 'xl' } })

export const DoubleExtraLarge = meta.story({ args: { size: '2xl' } })

export const Full = meta.story({ args: { size: 'full' } })
